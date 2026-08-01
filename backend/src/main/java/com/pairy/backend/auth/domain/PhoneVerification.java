package com.pairy.backend.auth.domain;

import com.pairy.backend.common.domain.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.Objects;

/**
 * 휴대폰 인증번호의 발급, 검증 시도, 완료, 일회성 소비 상태를 관리하는 Entity다.
 *
 * <p>전화번호와 인증번호 원문은 보관하지 않는다. 번호별 제한 조회에는 phoneHash를,
 * 실제 SMS 발송에는 제한적으로 복호화할 수 있는 phoneEncrypted를 사용한다.</p>
 */
@Entity
@Table(name = "phone_verification")
public class PhoneVerification extends BaseEntity {

    /** 가입·아이디 복구·비밀번호 재설정 중 인증 요청의 사용 목적이다. */
    @Enumerated(EnumType.STRING)
    @Column(name = "purpose", nullable = false, length = 32)
    private PhoneVerificationPurpose purpose;

    /** 정규화 전화번호의 SHA-256 해시이며 원문 복원에는 사용할 수 없다. */
    @Column(name = "phone_hash", nullable = false, length = 64)
    private String phoneHash;

    /** SMS 발송이 필요할 때만 복호화하는 정규화 전화번호 암호문이다. */
    @Column(name = "phone_encrypted", nullable = false, columnDefinition = "text")
    private String phoneEncrypted;

    /** 입력된 인증번호 비교에 사용하는 단방향 해시다. */
    @Column(name = "code_hash", nullable = false, length = 255)
    private String codeHash;

    /** 인증번호가 유효한 마지막 UTC 시각이다. */
    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;

    /** 현재까지 실패한 인증번호 검증 횟수다. */
    @Column(name = "attempts", nullable = false)
    private int attempts;

    /** 해당 요청에서 허용하는 최대 실패 횟수다. */
    @Column(name = "max_attempts", nullable = false)
    private int maxAttempts;

    /** 올바른 인증번호 검증을 완료한 UTC 시각이다. */
    @Column(name = "verified_at")
    private Instant verifiedAt;

    /** 가입이나 복구 처리에서 검증 결과를 일회성으로 사용한 UTC 시각이다. */
    @Column(name = "consumed_at")
    private Instant consumedAt;

    /** JPA가 데이터베이스 조회 결과를 복원할 때 사용하는 생성자다. */
    protected PhoneVerification() {}

    /**
     * 새 휴대폰 인증 요청을 생성한다.
     *
     * @param purpose 인증 요청의 업무 목적
     * @param phoneHash 정규화 전화번호의 SHA-256 해시
     * @param phoneEncrypted 정규화 전화번호의 암호문
     * @param codeHash 인증번호의 단방향 해시
     * @param expiresAt 인증번호 만료 UTC 시각
     * @param maxAttempts 최대 실패 허용 횟수
     * @return 아직 검증되지 않은 신규 인증 요청
     */
    public static PhoneVerification issue(
        PhoneVerificationPurpose purpose,
        String phoneHash,
        String phoneEncrypted,
        String codeHash,
        Instant expiresAt,
        int maxAttempts
    ) {
        if (maxAttempts <= 0) {
            throw new IllegalArgumentException("maxAttempts must be positive");
        }

        PhoneVerification verification = new PhoneVerification();
        verification.purpose = Objects.requireNonNull(purpose, "purpose");
        verification.phoneHash = requireText(phoneHash, "phoneHash");
        verification.phoneEncrypted = requireText(phoneEncrypted, "phoneEncrypted");
        verification.codeHash = requireText(codeHash, "codeHash");
        verification.expiresAt = Objects.requireNonNull(expiresAt, "expiresAt");
        verification.maxAttempts = maxAttempts;
        verification.attempts = 0;
        return verification;
    }

    /**
     * 잘못된 인증번호 입력 횟수를 한 번 증가시킨다.
     * 서비스는 변경 상태가 DB에 반영된 뒤 불일치 오류를 반환해야 한다.
     */
    public void recordFailedAttempt() {
        if (!hasAttemptsRemaining()) {
            throw new IllegalStateException("verification attempts exhausted");
        }
        attempts++;
    }

    /**
     * 올바른 인증번호 검증 완료 시각을 기록한다.
     *
     * @param verifiedAt 검증을 완료한 UTC 시각
     */
    public void markVerified(Instant verifiedAt) {
        if (this.verifiedAt != null) {
            return;
        }
        this.verifiedAt = Objects.requireNonNull(verifiedAt, "verifiedAt");
    }

    /**
     * 검증 결과를 가입 또는 계정 복구에 일회성으로 사용 처리한다.
     *
     * @param consumedAt 사용을 완료한 UTC 시각
     */
    public void consume(Instant consumedAt) {
        if (!isVerified()) {
            throw new IllegalStateException("unverified request cannot be consumed");
        }
        if (this.consumedAt != null) {
            throw new IllegalStateException("verification already consumed");
        }
        this.consumedAt = Objects.requireNonNull(consumedAt, "consumedAt");
    }

    /** 주어진 시각을 기준으로 인증번호가 만료됐는지 확인한다. */
    public boolean isExpiredAt(Instant now) {
        return !Objects.requireNonNull(now, "now").isBefore(expiresAt);
    }

    /** 추가 인증번호 입력 시도가 가능한지 확인한다. */
    public boolean hasAttemptsRemaining() {
        return attempts < maxAttempts;
    }

    /** 인증번호 검증이 완료됐는지 확인한다. */
    public boolean isVerified() {
        return verifiedAt != null;
    }

    /** 검증 결과가 이미 일회성으로 사용됐는지 확인한다. */
    public boolean isConsumed() {
        return consumedAt != null;
    }

    /** 빈 문자열을 허용하지 않는 민감값 필드의 공통 생성 검증이다. */
    private static String requireText(String value, String fieldName) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(fieldName + " must not be blank");
        }
        return value;
    }

    /** 인증 요청의 업무 목적을 반환한다. */
    public PhoneVerificationPurpose getPurpose() { return purpose; }

    /** 제한 조회에 사용하는 정규화 전화번호 해시를 반환한다. */
    public String getPhoneHash() { return phoneHash; }

    /** SMS 발송용 정규화 전화번호 암호문을 반환한다. */
    public String getPhoneEncrypted() { return phoneEncrypted; }

    /** 인증번호 비교용 해시를 반환한다. */
    public String getCodeHash() { return codeHash; }

    /** 인증번호 만료 UTC 시각을 반환한다. */
    public Instant getExpiresAt() { return expiresAt; }

    /** 현재 실패한 검증 횟수를 반환한다. */
    public int getAttempts() { return attempts; }

    /** 최대 실패 허용 횟수를 반환한다. */
    public int getMaxAttempts() { return maxAttempts; }

    /** 검증 완료 UTC 시각을 반환한다. */
    public Instant getVerifiedAt() { return verifiedAt; }

    /** 일회성 소비 완료 UTC 시각을 반환한다. */
    public Instant getConsumedAt() { return consumedAt; }
}
