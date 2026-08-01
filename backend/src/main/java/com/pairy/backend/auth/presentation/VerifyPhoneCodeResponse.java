package com.pairy.backend.auth.presentation;

import com.pairy.backend.auth.application.PhoneVerificationResult;

import java.time.Instant;

/** 인증 완료 후 가입·복구 단계가 사용할 서명 토큰을 반환하는 응답 JSON 계약이다. */
public record VerifyPhoneCodeResponse(String verificationToken, Instant expiresAt) {

    /** Application Service 결과를 외부 API 응답 DTO로 변환한다. */
    public static VerifyPhoneCodeResponse from(PhoneVerificationResult result) {
        return new VerifyPhoneCodeResponse(result.verificationToken(), result.expiresAt());
    }
}
