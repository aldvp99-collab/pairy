package com.pairy.backend.auth.domain;

/**
 * 휴대폰 인증번호를 발급한 업무 목적을 구분한다.
 * 목적이 다른 인증 결과를 가입이나 계정 복구에 교차 사용하지 못하게 한다.
 */
public enum PhoneVerificationPurpose {
    /** 신규 회원가입 전에 전화번호 소유권을 확인한다. */
    SIGN_UP,

    /** 분실한 로그인 ID를 조회하기 전에 본인 여부를 확인한다. */
    RECOVER_LOGIN_ID,

    /** 비밀번호 재설정 전에 본인 여부를 확인한다. */
    RESET_PASSWORD
}
