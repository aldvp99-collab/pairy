package com.pairy.backend.auth.application;

import com.pairy.backend.auth.domain.PhoneVerification;
import com.pairy.backend.auth.domain.PhoneVerificationRepository;
import com.pairy.backend.common.domain.DomainException;
import com.pairy.backend.common.domain.ErrorCode;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;

/**
 * 휴대폰 인증번호 발송과 검증 유스케이스를 조율하는 Application Service다.
 * 정규화·암호화·해시·SMS Port를 조합하고 DB 트랜잭션 안에서 제한과 상태 전이를 보장한다.
 */
@Service
public class PhoneVerificationService {

    private static final Duration CODE_TTL = Duration.ofMinutes(5);
    private static final Duration RESEND_COOLDOWN = Duration.ofSeconds(30);
    private static final Duration VERIFICATION_TOKEN_TTL = Duration.ofMinutes(10);
    private static final int MAX_ATTEMPTS = 5;
    private static final int DAILY_SEND_LIMIT = 10;

    private final PhoneVerificationRepository repository;
    private final PhoneNumberNormalizer phoneNumberNormalizer;
    private final PhoneDataProtector phoneDataProtector;
    private final VerificationCodeGenerator codeGenerator;
    private final PasswordEncoder passwordEncoder;
    private final SmsSender smsSender;
    private final VerificationTokenService verificationTokenService;
    private final Clock clock;

    /** 휴대폰 인증 유스케이스에 필요한 Repository와 보안·외부 Port를 주입받는다. */
    public PhoneVerificationService(
        PhoneVerificationRepository repository,
        PhoneNumberNormalizer phoneNumberNormalizer,
        PhoneDataProtector phoneDataProtector,
        VerificationCodeGenerator codeGenerator,
        PasswordEncoder passwordEncoder,
        SmsSender smsSender,
        VerificationTokenService verificationTokenService,
        Clock clock
    ) {
        this.repository = repository;
        this.phoneNumberNormalizer = phoneNumberNormalizer;
        this.phoneDataProtector = phoneDataProtector;
        this.codeGenerator = codeGenerator;
        this.passwordEncoder = passwordEncoder;
        this.smsSender = smsSender;
        this.verificationTokenService = verificationTokenService;
        this.clock = clock;
    }

    /**
     * 전화번호를 정규화하고 제한을 확인한 후 새 인증번호를 저장·발송한다.
     * SMS Adapter가 실패하면 예외가 전파되어 생성한 DB 행도 함께 rollback된다.
     *
     * @param command 사용자 전화번호와 인증 목적
     * @return 요청 ID, 코드 만료시각, 재발송 가능시각
     */
    @Transactional
    public PhoneCodeResult sendPhoneCode(SendPhoneCodeCommand command) {
        Instant now = clock.instant();
        String normalizedPhone = phoneNumberNormalizer.normalize(command.phone());
        String phoneHash = phoneDataProtector.hash(normalizedPhone);

        ensureResendAvailable(phoneHash, command.purpose(), now);
        ensureDailyLimitAvailable(phoneHash, now);

        String rawCode = codeGenerator.generate();
        PhoneVerification verification = PhoneVerification.issue(
            command.purpose(),
            phoneHash,
            phoneDataProtector.encrypt(normalizedPhone),
            passwordEncoder.encode(rawCode),
            now.plus(CODE_TTL),
            MAX_ATTEMPTS
        );

        PhoneVerification saved = repository.save(verification);
        smsSender.sendVerificationCode(normalizedPhone, rawCode);
        return new PhoneCodeResult(saved.getId(), saved.getExpiresAt(), now.plus(RESEND_COOLDOWN));
    }

    /**
     * 행 잠금으로 동시 검증을 직렬화하고 인증번호를 비교해 서명된 일회성 토큰을 발급한다.
     * 코드 불일치 예외만 rollback하지 않아 실패 횟수가 DB에 보존된다.
     *
     * @param command 인증 요청 ID와 사용자가 입력한 인증번호
     * @return 10분 동안 유효한 가입·복구용 verificationToken
     */
    @Transactional(noRollbackFor = PhoneCodeMismatchException.class)
    public PhoneVerificationResult verifyPhoneCode(VerifyPhoneCodeCommand command) {
        Instant now = clock.instant();
        PhoneVerification verification = repository.findByIdForUpdate(command.requestId())
            .orElseThrow(() -> new DomainException(ErrorCode.NOT_FOUND));

        if (verification.isExpiredAt(now)) {
            throw new DomainException(ErrorCode.AUTH_CODE_EXPIRED);
        }
        if (!verification.hasAttemptsRemaining()) {
            throw new DomainException(ErrorCode.AUTH_CODE_RATE_LIMITED);
        }

        if (!verification.isVerified()) {
            if (!passwordEncoder.matches(command.code(), verification.getCodeHash())) {
                verification.recordFailedAttempt();
                throw new PhoneCodeMismatchException();
            }
            verification.markVerified(now);
        }

        Instant tokenExpiresAt = now.plus(VERIFICATION_TOKEN_TTL);
        VerificationTokenService.IssuedVerificationToken token = verificationTokenService.issue(
            verification.getId(),
            verification.getPurpose(),
            tokenExpiresAt
        );
        return new PhoneVerificationResult(token.token(), token.expiresAt());
    }

    /** 동일 번호·목적의 최근 발송 후 30초가 지나지 않았으면 재발송을 차단한다. */
    private void ensureResendAvailable(
        String phoneHash,
        com.pairy.backend.auth.domain.PhoneVerificationPurpose purpose,
        Instant now
    ) {
        repository.findFirstByPhoneHashAndPurposeOrderByCreatedAtDesc(phoneHash, purpose)
            .map(PhoneVerification::getCreatedAt)
            .filter(createdAt -> createdAt.plus(RESEND_COOLDOWN).isAfter(now))
            .ifPresent(createdAt -> {
                throw new DomainException(ErrorCode.AUTH_CODE_RATE_LIMITED);
            });
    }

    /** UTC 기준 오늘 생성된 요청이 정책상 일일 최대치에 도달했는지 확인한다. */
    private void ensureDailyLimitAvailable(String phoneHash, Instant now) {
        Instant startOfDay = now.atZone(ZoneOffset.UTC)
            .toLocalDate()
            .atStartOfDay(ZoneOffset.UTC)
            .toInstant();
        if (repository.countByPhoneHashAndCreatedAtGreaterThanEqual(phoneHash, startOfDay)
            >= DAILY_SEND_LIMIT) {
            throw new DomainException(ErrorCode.AUTH_CODE_RATE_LIMITED);
        }
    }
}
