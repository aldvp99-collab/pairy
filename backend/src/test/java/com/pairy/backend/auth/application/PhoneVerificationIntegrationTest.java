package com.pairy.backend.auth.application;

import com.pairy.backend.auth.domain.PhoneVerification;
import com.pairy.backend.auth.domain.PhoneVerificationPurpose;
import com.pairy.backend.auth.domain.PhoneVerificationRepository;
import com.pairy.backend.common.domain.DomainException;
import com.pairy.backend.common.domain.ErrorCode;
import com.pairy.backend.support.PostgresIntegrationTest;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.verify;

/**
 * Testcontainers PostgreSQL에서 휴대폰 인증 마이그레이션과 전체 Application Service 흐름을 검증한다.
 * 실제 SMS 대신 Mock Port가 받은 값만 메모리에서 확인하며 코드 원문을 DB나 로그에 남기지 않는다.
 */
@SpringBootTest
class PhoneVerificationIntegrationTest extends PostgresIntegrationTest {

    @MockitoBean
    JwtDecoder jwtDecoder;

    @MockitoBean
    SmsSender smsSender;

    @Autowired
    PhoneVerificationService service;

    @Autowired
    PhoneVerificationRepository repository;

    @Autowired
    JdbcTemplate jdbcTemplate;

    /** 각 테스트가 인증 요청 상태와 횟수에 영향을 주지 않도록 테이블을 비운다. */
    @BeforeEach
    void clearVerificationRequests() {
        repository.deleteAll();
    }

    /** 마이그레이션이 테이블·인덱스를 만들고 phone_hash를 Hibernate 호환 VARCHAR로 변환했는지 확인한다. */
    @Test
    void migrationCreatesPhoneVerificationTableAndIndex() {
        Boolean tableExists = jdbcTemplate.queryForObject(
            "select to_regclass('public.phone_verification') is not null",
            Boolean.class
        );
        Boolean indexExists = jdbcTemplate.queryForObject(
            "select to_regclass('public.idx_phone_verification_phone_purpose_created') is not null",
            Boolean.class
        );
        String phoneHashType = jdbcTemplate.queryForObject(
            """
                select data_type
                from information_schema.columns
                where table_schema = 'public'
                  and table_name = 'phone_verification'
                  and column_name = 'phone_hash'
                """,
            String.class
        );

        assertThat(tableExists).isTrue();
        assertThat(indexExists).isTrue();
        assertThat(phoneHashType).isEqualTo("character varying");
    }

    /** 발송된 코드를 검증하면 암호화된 DB 행과 10분 유효 서명 토큰이 생성되는지 확인한다. */
    @Test
    void sendsAndVerifiesPhoneCode() {
        PhoneCodeResult sent = service.sendPhoneCode(
            new SendPhoneCodeCommand("010-1234-5678", PhoneVerificationPurpose.SIGN_UP)
        );
        ArgumentCaptor<String> phoneCaptor = ArgumentCaptor.forClass(String.class);
        ArgumentCaptor<String> codeCaptor = ArgumentCaptor.forClass(String.class);
        verify(smsSender).sendVerificationCode(phoneCaptor.capture(), codeCaptor.capture());

        PhoneVerificationResult verified = service.verifyPhoneCode(
            new VerifyPhoneCodeCommand(sent.requestId(), codeCaptor.getValue())
        );
        PhoneVerification stored = repository.findById(sent.requestId()).orElseThrow();

        assertThat(phoneCaptor.getValue()).isEqualTo("+821012345678");
        assertThat(stored.getPhoneHash()).doesNotContain(phoneCaptor.getValue());
        assertThat(stored.getPhoneEncrypted()).doesNotContain(phoneCaptor.getValue());
        assertThat(stored.getCodeHash()).doesNotContain(codeCaptor.getValue());
        assertThat(stored.isVerified()).isTrue();
        assertThat(verified.verificationToken()).isNotBlank();
        assertThat(verified.expiresAt()).isAfter(sent.expiresAt());
    }

    /** 코드 불일치 오류가 발생해도 실패 횟수는 rollback되지 않고 DB에 보존되는지 확인한다. */
    @Test
    void persistsAttemptWhenCodeDoesNotMatch() {
        PhoneCodeResult sent = service.sendPhoneCode(
            new SendPhoneCodeCommand("010-9876-5432", PhoneVerificationPurpose.RESET_PASSWORD)
        );
        ArgumentCaptor<String> codeCaptor = ArgumentCaptor.forClass(String.class);
        verify(smsSender).sendVerificationCode(org.mockito.ArgumentMatchers.anyString(), codeCaptor.capture());
        String wrongCode = codeCaptor.getValue().equals("000000") ? "000001" : "000000";

        assertThatThrownBy(() -> service.verifyPhoneCode(
            new VerifyPhoneCodeCommand(sent.requestId(), wrongCode)
        )).isInstanceOfSatisfying(DomainException.class, ex ->
            assertThat(ex.getErrorCode()).isEqualTo(ErrorCode.AUTH_CODE_MISMATCH));

        PhoneVerification stored = repository.findById(sent.requestId()).orElseThrow();
        assertThat(stored.getAttempts()).isEqualTo(1);
        assertThat(stored.isVerified()).isFalse();
    }
}
