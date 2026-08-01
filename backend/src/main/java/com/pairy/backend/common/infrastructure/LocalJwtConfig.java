package com.pairy.backend.common.infrastructure;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;

import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import java.security.NoSuchAlgorithmException;

/**
 * local 프로필에서만 사용하는 JWT 검증 설정이다.
 *
 * <p>아직 실제 로그인과 토큰 발급 기능이 구현되지 않은 공통 기반 단계이므로,
 * 애플리케이션을 재시작할 때마다 새로운 HS256 키를 메모리에 생성한다. 이 방식은
 * 개발용 기동과 보안 필터 검증만 지원하며, 발급한 토큰을 재시작 이후까지 유지하지
 * 않는다. 실제 토큰 발급 기능을 구현할 때는 환경변수 또는 외부 Secret Manager에서
 * 키를 주입하는 설정으로 교체해야 한다.</p>
 */
@Configuration
@Profile("local")
public class LocalJwtConfig {

    /**
     * local 프로필의 JWT 서명 검증에 사용할 256비트 HMAC 키를 생성한다.
     *
     * @return 현재 애플리케이션 프로세스에서만 유지되는 임시 비밀키
     * @throws NoSuchAlgorithmException 실행 중인 JDK가 HmacSHA256을 지원하지 않는 경우
     */
    @Bean
    SecretKey localJwtSecretKey() throws NoSuchAlgorithmException {
        KeyGenerator keyGenerator = KeyGenerator.getInstance("HmacSHA256");
        keyGenerator.init(256);
        return keyGenerator.generateKey();
    }

    /**
     * Bearer JWT의 HS256 서명을 검증하는 local 전용 디코더를 만든다.
     *
     * @param localJwtSecretKey 같은 프로세스에서 생성된 local 전용 HMAC 키
     * @return Spring Security Resource Server가 사용할 JWT 디코더
     */
    @Bean
    JwtDecoder jwtDecoder(@Qualifier("localJwtSecretKey") SecretKey localJwtSecretKey) {
        return NimbusJwtDecoder.withSecretKey(localJwtSecretKey)
            .macAlgorithm(MacAlgorithm.HS256)
            .build();
    }
}
