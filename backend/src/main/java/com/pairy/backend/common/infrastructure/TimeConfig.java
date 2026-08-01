package com.pairy.backend.common.infrastructure;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Clock;

/**
 * 도메인과 Application Service가 현재 UTC 시각을 일관되게 사용하도록 Clock을 제공한다.
 * 테스트에서는 고정 Clock으로 교체해 만료와 제한 정책을 결정적으로 검증할 수 있다.
 */
@Configuration
public class TimeConfig {

    /** 시스템 UTC 시각을 제공하는 기본 Clock Bean을 생성한다. */
    @Bean
    Clock clock() {
        return Clock.systemUTC();
    }
}
