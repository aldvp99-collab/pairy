package com.pairy.backend.auth.infrastructure;

import com.pairy.backend.auth.application.VerificationTokenService;
import com.pairy.backend.auth.domain.PhoneVerificationPurpose;
import com.pairy.backend.common.domain.DomainException;
import com.pairy.backend.common.domain.ErrorCode;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.Base64;
import java.util.UUID;

/**
 * 요청 ID·목적·만료시각 payload에 HmacSHA256 서명을 붙이는 verificationToken 구현체다.
 * 토큰 원문은 DB에 저장하지 않고, 실제 일회성 소비 여부는 phone_verification 행에서 관리한다.
 */
@Component
public class HmacVerificationTokenService implements VerificationTokenService {

    private static final String HMAC_ALGORITHM = "HmacSHA256";
    private static final Base64.Encoder BASE64_URL_ENCODER = Base64.getUrlEncoder().withoutPadding();
    private static final Base64.Decoder BASE64_URL_DECODER = Base64.getUrlDecoder();

    private final SecretKey verificationTokenKey;

    /** verificationToken 서명과 검증에 사용할 환경별 HMAC 키를 주입받는다. */
    public HmacVerificationTokenService(
        @Qualifier("verificationTokenKey") SecretKey verificationTokenKey
    ) {
        this.verificationTokenKey = verificationTokenKey;
    }

    /** payload를 URL-safe Base64로 인코딩하고 HMAC 서명을 추가해 토큰을 발급한다. */
    @Override
    public IssuedVerificationToken issue(
        UUID requestId,
        PhoneVerificationPurpose purpose,
        Instant expiresAt
    ) {
        String payloadText = requestId + ":" + purpose.name() + ":" + expiresAt.getEpochSecond();
        String payload = BASE64_URL_ENCODER.encodeToString(payloadText.getBytes(StandardCharsets.UTF_8));
        String signature = BASE64_URL_ENCODER.encodeToString(sign(payload));
        return new IssuedVerificationToken(payload + "." + signature, expiresAt);
    }

    /** 서명, payload 형식, 만료시각을 검증하고 유효한 토큰 정보만 반환한다. */
    @Override
    public VerificationTokenPayload verify(String token, Instant now) {
        try {
            String[] parts = token.split("\\.", -1);
            if (parts.length != 2) {
                throw invalidToken();
            }

            byte[] expectedSignature = sign(parts[0]);
            byte[] actualSignature = BASE64_URL_DECODER.decode(parts[1]);
            if (!MessageDigest.isEqual(expectedSignature, actualSignature)) {
                throw invalidToken();
            }

            String payloadText = new String(BASE64_URL_DECODER.decode(parts[0]), StandardCharsets.UTF_8);
            String[] payload = payloadText.split(":", -1);
            if (payload.length != 3) {
                throw invalidToken();
            }

            VerificationTokenPayload verified = new VerificationTokenPayload(
                UUID.fromString(payload[0]),
                PhoneVerificationPurpose.valueOf(payload[1]),
                Instant.ofEpochSecond(Long.parseLong(payload[2]))
            );
            if (!now.isBefore(verified.expiresAt())) {
                throw invalidToken();
            }
            return verified;
        } catch (DomainException ex) {
            throw ex;
        } catch (RuntimeException ex) {
            throw invalidToken();
        }
    }

    /** 인코딩된 payload의 HmacSHA256 서명 바이트를 생성한다. */
    private byte[] sign(String payload) {
        try {
            Mac mac = Mac.getInstance(HMAC_ALGORITHM);
            mac.init(verificationTokenKey);
            return mac.doFinal(payload.getBytes(StandardCharsets.US_ASCII));
        } catch (Exception ex) {
            throw new IllegalStateException("verification token signing failed", ex);
        }
    }

    /** 토큰 검증 세부 사유를 외부에 노출하지 않는 공통 도메인 예외를 만든다. */
    private DomainException invalidToken() {
        return new DomainException(ErrorCode.AUTH_VERIFICATION_TOKEN_INVALID);
    }
}
