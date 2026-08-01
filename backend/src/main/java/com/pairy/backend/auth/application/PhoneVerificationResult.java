package com.pairy.backend.auth.application;

import java.time.Instant;

/** 인증번호 검증 성공 후 가입·복구 단계에서 사용할 서명 토큰 결과다. */
public record PhoneVerificationResult(String verificationToken, Instant expiresAt) {}
