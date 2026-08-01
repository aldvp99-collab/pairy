package com.pairy.backend.auth.application;

import org.springframework.stereotype.Component;

import java.security.SecureRandom;

/** 휴대폰 소유권 검증에 사용할 예측 불가능한 6자리 숫자 인증번호를 생성한다. */
@Component
public class VerificationCodeGenerator {

    private static final int CODE_BOUND = 1_000_000;
    private final SecureRandom secureRandom = new SecureRandom();

    /** 앞자리 0을 포함할 수 있는 고정 길이 6자리 인증번호를 반환한다. */
    public String generate() {
        return "%06d".formatted(secureRandom.nextInt(CODE_BOUND));
    }
}
