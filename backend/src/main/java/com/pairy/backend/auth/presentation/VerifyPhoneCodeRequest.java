package com.pairy.backend.auth.presentation;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

import java.util.UUID;

/** 사용자가 입력한 6자리 인증번호를 검증하는 API 요청 JSON 계약이다. */
public record VerifyPhoneCodeRequest(
    @NotNull(message = "인증 요청 ID는 필수입니다.")
    UUID requestId,

    @NotBlank(message = "인증번호는 필수입니다.")
    @Pattern(regexp = "\\d{6}", message = "인증번호는 6자리 숫자여야 합니다.")
    String code
) {}
