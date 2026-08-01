package com.pairy.backend.auth.infrastructure;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import java.security.NoSuchAlgorithmException;

/**
 * local/test 환경의 휴대폰 개인정보 암호화 키를 메모리에서 생성하는 설정이다.
 * 운영 환경에서는 Secret Manager에서 주입한 고정 키를 사용하는 설정으로 교체해야 한다.
 */
@Configuration
@Profile({"local", "test"})
public class AuthKeyConfig {

    /**
     * 전화번호 AES-GCM 암복호화에 사용할 256비트 임시 키를 생성한다.
     *
     * @return 현재 프로세스에서만 유지되는 AES 비밀키
     * @throws NoSuchAlgorithmException 실행 중인 JDK가 AES 키 생성을 지원하지 않는 경우
     */
    @Bean
    SecretKey phoneEncryptionKey() throws NoSuchAlgorithmException {
        KeyGenerator keyGenerator = KeyGenerator.getInstance("AES");
        keyGenerator.init(256);
        return keyGenerator.generateKey();
    }

    /**
     * 가입·복구용 일회성 verificationToken 서명에 사용할 임시 HMAC 키를 생성한다.
     *
     * @return 현재 프로세스에서만 유지되는 HmacSHA256 비밀키
     * @throws NoSuchAlgorithmException 실행 중인 JDK가 HmacSHA256을 지원하지 않는 경우
     */
    @Bean
    SecretKey verificationTokenKey() throws NoSuchAlgorithmException {
        KeyGenerator keyGenerator = KeyGenerator.getInstance("HmacSHA256");
        keyGenerator.init(256);
        return keyGenerator.generateKey();
    }
}
