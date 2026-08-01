package com.pairy.backend.auth.presentation;

import com.pairy.backend.auth.domain.PhoneVerificationPurpose;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/** 휴대폰 인증번호 발송 API가 검증할 요청 JSON 계약이다. */
public record SendPhoneCodeRequest(
    @NotBlank(message = "휴대폰 번호는 필수입니다.")
    String phone,

    @NotNull(message = "인증 목적은 필수입니다.")
    PhoneVerificationPurpose purpose
) {}
