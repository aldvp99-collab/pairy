package com.pairy.backend;

import com.pairy.backend.support.PostgresIntegrationTest;
import org.flywaydb.core.Flyway;
import org.flywaydb.core.api.MigrationState;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class BackendApplicationTests extends PostgresIntegrationTest {

    @MockitoBean
    JwtDecoder jwtDecoder;

    @Autowired
    Flyway flyway;

    @Test
    void contextLoads() {}

    @Test
    void flywayMigrationSuccess() {
        assertThat(flyway.info().applied()).isNotEmpty();
        assertThat(flyway.info().current().getState()).isEqualTo(MigrationState.SUCCESS);
    }
}
