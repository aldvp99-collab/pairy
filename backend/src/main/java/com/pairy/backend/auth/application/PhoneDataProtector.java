package com.pairy.backend.auth.application;

/**
 * 정규화 전화번호의 조회용 해시와 보관용 암호문을 생성하는 보안 Port다.
 */
public interface PhoneDataProtector {

    /** 번호별 제한 조회에 사용할 복원 불가능한 고정 길이 해시를 생성한다. */
    String hash(String normalizedPhone);

    /** SMS 재발송에 필요할 때만 복호화할 수 있는 전화번호 암호문을 생성한다. */
    String encrypt(String normalizedPhone);

    /** 저장된 암호문을 정규화 전화번호로 복호화한다. */
    String decrypt(String encryptedPhone);
}
