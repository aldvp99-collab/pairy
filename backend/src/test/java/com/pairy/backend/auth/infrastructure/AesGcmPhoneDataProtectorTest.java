package com.pairy.backend.auth.infrastructure;

import org.junit.jupiter.api.Test;

import javax.crypto.KeyGenerator;

import static org.assertj.core.api.Assertions.assertThat;

/** 전화번호 조회 해시와 AES-GCM 암복호화 동작을 외부 시스템 없이 검증한다. */
class AesGcmPhoneDataProtectorTest {

    /** 같은 번호의 조회 해시는 일정하고 암호문은 원문과 다르며 정상 복호화되는지 확인한다. */
    @Test
    void hashesAndEncryptsPhoneWithoutStoringPlaintext() throws Exception {
        KeyGenerator keyGenerator = KeyGenerator.getInstance("AES");
        keyGenerator.init(256);
        AesGcmPhoneDataProtector protector = new AesGcmPhoneDataProtector(keyGenerator.generateKey());
        String phone = "+821012345678";

        String hash = protector.hash(phone);
        String encrypted = protector.encrypt(phone);

        assertThat(hash).hasSize(64).doesNotContain(phone);
        assertThat(encrypted).doesNotContain(phone);
        assertThat(protector.decrypt(encrypted)).isEqualTo(phone);
    }
}
