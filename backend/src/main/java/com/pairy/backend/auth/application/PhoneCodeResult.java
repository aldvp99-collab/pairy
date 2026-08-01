package com.pairy.backend.auth.application;

import java.time.Instant;
import java.util.UUID;

/** 인증번호 발송 후 클라이언트가 검증과 재발송 시점을 관리하는 데 필요한 결과다. */
public record PhoneCodeResult(UUID requestId, Instant expiresAt, Instant resendAt) {}
