package com.pairy.backend.auth.application;

import java.util.UUID;

/** 발급된 요청 ID와 사용자가 입력한 인증번호를 검증 유스케이스에 전달하는 명령이다. */
public record VerifyPhoneCodeCommand(UUID requestId, String code) {}
