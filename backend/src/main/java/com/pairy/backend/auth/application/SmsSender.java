package com.pairy.backend.auth.application;

/**
 * 휴대폰 인증번호를 외부 SMS 제공자에게 전달하는 출력 Port다.
 * Application Service는 구체적인 SMS 업체 SDK에 직접 의존하지 않는다.
 */
public interface SmsSender {

    /**
     * 정규화된 수신번호로 일회용 인증번호를 발송한다.
     * 구현체는 전화번호와 인증번호를 로그에 기록하면 안 된다.
     *
     * @param normalizedPhone E.164 형식으로 정규화된 수신번호
     * @param code 발송할 일회용 인증번호 원문
     */
    void sendVerificationCode(String normalizedPhone, String code);
}
