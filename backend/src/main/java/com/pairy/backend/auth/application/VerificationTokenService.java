package com.pairy.backend.auth.application;

import com.pairy.backend.auth.domain.PhoneVerificationPurpose;

import java.time.Instant;
import java.util.UUID;

/**
 * 휴대폰 검증 완료 사실을 가입·복구 단계로 안전하게 전달하는 서명 토큰 Port다.
 */
public interface VerificationTokenService {

    /** 요청 ID, 목적, 만료시각을 위변조할 수 없도록 서명한 토큰을 발급한다. */
    IssuedVerificationToken issue(
        UUID requestId,
        PhoneVerificationPurpose purpose,
        Instant expiresAt
    );

    /** 토큰 서명과 만료시각을 확인하고 내부 payload를 반환한다. */
    VerificationTokenPayload verify(String token, Instant now);

    /** 클라이언트에 반환할 토큰 원문과 만료시각이다. */
    record IssuedVerificationToken(String token, Instant expiresAt) {}

    /** 서명 검증을 마친 가입·복구용 토큰의 내부 정보다. */
    record VerificationTokenPayload(
        UUID requestId,
        PhoneVerificationPurpose purpose,
        Instant expiresAt
    ) {}
}
