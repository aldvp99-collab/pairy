package com.pairy.backend.common.infrastructure;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    /**
     * 비밀번호와 휴대폰 인증번호 원문을 단방향 BCrypt 해시로 변환한다.
     * 같은 입력도 매번 다른 salt를 사용하므로 반드시 matches 메서드로 비교해야 한다.
     */
    @Bean
    PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    /**
     * Spring Boot Actuator 관리 엔드포인트 보안 체인. (우선순위 1순위)
     *
     * /actuator/** 경로는 앱 상태(health), 메트릭 등 운영 정보를 제공하는 Spring Boot Actuator 전용 경로다.
     * - /actuator/health : 인증 없이 누구나 접근 가능 (로드밸런서·모니터링 도구가 사용)
     * - 그 외 /actuator/** : 전부 차단 (metrics, env 등 민감 정보 노출 방지)
     */
    @Bean
    @Order(1)
    SecurityFilterChain managementFilterChain(HttpSecurity http) throws Exception {
        return http
            .securityMatcher("/actuator/**")
            .csrf(AbstractHttpConfigurer::disable)
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/actuator/health").permitAll()
                .anyRequest().denyAll()
            )
            .build();
    }

    /**
     * API 엔드포인트 보안 체인. (우선순위 2순위)
     *
     * - /api/v1/auth/** : 로그인·회원가입 등 인증 전 접근이 필요한 경로이므로 허용
     * - 그 외 /api/v1/** : Authorization 헤더의 JWT Bearer 토큰으로 인증 필요
     * - 세션을 사용하지 않는 Stateless 방식으로 동작한다 (JWT 기반이므로 서버에 세션 저장 불필요)
     * - CSRF 비활성화: 브라우저 쿠키 세션이 없으므로 CSRF 공격 대상이 아님
     */
    @Bean
    @Order(2)
    SecurityFilterChain apiFilterChain(HttpSecurity http) throws Exception {
        return http
            .securityMatcher("/api/v1/**")
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/auth/**").permitAll()
                .anyRequest().authenticated()
            )
            .oauth2ResourceServer(oauth2 -> oauth2.jwt(Customizer.withDefaults()))
            .build();
    }

    /**
     * 위 두 체인에 해당하지 않는 모든 경로를 차단하는 안전망. (우선순위 3순위)
     *
     * /actuator, /api/v1 외에 나중에 추가될 경로(예: /swagger-ui/**)가
     * 의도치 않게 인증 없이 노출되는 것을 방지한다.
     * 허용할 경로가 생기면 이 체인에 명시적으로 추가해야 한다.
     */
    @Bean
    @Order(3)
    SecurityFilterChain defaultFilterChain(HttpSecurity http) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .authorizeHttpRequests(auth -> auth.anyRequest().denyAll())
            .build();
    }
}
