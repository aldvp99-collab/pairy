package com.pairy.backend.auth.application;

import com.pairy.backend.auth.domain.PhoneVerificationPurpose;

/** 휴대폰 인증번호 발송 유스케이스에 전달하는 입력 명령이다. */
public record SendPhoneCodeCommand(String phone, PhoneVerificationPurpose purpose) {}
