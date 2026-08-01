package com.pairy.backend.auth.presentation;

import com.pairy.backend.auth.application.PhoneCodeResult;

import java.time.Instant;
import java.util.UUID;

/** 인증번호 발송 후 요청 식별자와 클라이언트 타이머 정보를 반환하는 응답 JSON 계약이다. */
public record SendPhoneCodeResponse(UUID requestId, Instant expiresAt, Instant resendAt) {

    /** Application Service 결과를 외부 API 응답 DTO로 변환한다. */
    public static SendPhoneCodeResponse from(PhoneCodeResult result) {
        return new SendPhoneCodeResponse(result.requestId(), result.expiresAt(), result.resendAt());
    }
}
