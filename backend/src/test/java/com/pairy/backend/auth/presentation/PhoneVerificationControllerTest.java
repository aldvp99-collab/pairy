package com.pairy.backend.auth.presentation;

import com.pairy.backend.auth.application.PhoneCodeResult;
import com.pairy.backend.auth.application.PhoneVerificationResult;
import com.pairy.backend.auth.application.PhoneVerificationService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** 휴대폰 인증 공개 API의 JSON 형식, validation, HTTP 상태를 Web MVC 계층에서 검증한다. */
@WebMvcTest(controllers = PhoneVerificationController.class)
class PhoneVerificationControllerTest {

    @Autowired
    MockMvc mockMvc;

    @MockitoBean
    PhoneVerificationService phoneVerificationService;

    @MockitoBean
    JwtDecoder jwtDecoder;

    /** 인증 전 사용자도 발송 API를 호출하고 요청 ID와 시간 정보를 받을 수 있는지 확인한다. */
    @Test
    void sendsPhoneCodeWithoutAuthentication() throws Exception {
        UUID requestId = UUID.randomUUID();
        Instant expiresAt = Instant.parse("2026-08-01T00:05:00Z");
        Instant resendAt = Instant.parse("2026-08-01T00:00:30Z");
        when(phoneVerificationService.sendPhoneCode(any()))
            .thenReturn(new PhoneCodeResult(requestId, expiresAt, resendAt));

        mockMvc.perform(post("/api/v1/auth/phone-codes")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "phone": "010-1234-5678",
                      "purpose": "SIGN_UP"
                    }
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.requestId").value(requestId.toString()))
            .andExpect(jsonPath("$.expiresAt").value("2026-08-01T00:05:00Z"))
            .andExpect(jsonPath("$.resendAt").value("2026-08-01T00:00:30Z"));
    }

    /** 인증번호 형식이 6자리 숫자가 아니면 Service 호출 전에 400 오류가 반환되는지 확인한다. */
    @Test
    void rejectsInvalidVerificationCodeFormat() throws Exception {
        mockMvc.perform(post("/api/v1/auth/phone-codes/verify")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "requestId": "2de555f4-d86b-44f1-8c60-8ff62997ec6e",
                      "code": "123"
                    }
                    """))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.code").value("INVALID_INPUT"))
            .andExpect(jsonPath("$.fieldErrors[0].field").value("code"));
    }

    /** 올바른 검증 요청이 가입·복구용 토큰과 만료시각으로 변환되는지 확인한다. */
    @Test
    void verifiesPhoneCodeWithoutAuthentication() throws Exception {
        Instant expiresAt = Instant.parse("2026-08-01T00:10:00Z");
        when(phoneVerificationService.verifyPhoneCode(any()))
            .thenReturn(new PhoneVerificationResult("signed-verification-token", expiresAt));

        mockMvc.perform(post("/api/v1/auth/phone-codes/verify")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "requestId": "2de555f4-d86b-44f1-8c60-8ff62997ec6e",
                      "code": "123456"
                    }
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.verificationToken").value("signed-verification-token"))
            .andExpect(jsonPath("$.expiresAt").value("2026-08-01T00:10:00Z"));
    }
}
