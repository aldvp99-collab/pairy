package com.pairy.backend.auth.presentation;

import com.pairy.backend.auth.application.PhoneCodeResult;
import com.pairy.backend.auth.application.PhoneVerificationResult;
import com.pairy.backend.auth.application.PhoneVerificationService;
import com.pairy.backend.auth.application.SendPhoneCodeCommand;
import com.pairy.backend.auth.application.VerifyPhoneCodeCommand;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/**
 * 인증 전 사용자가 휴대폰 인증번호를 발송하고 검증하는 공개 REST API다.
 * 입력 형식 검증과 DTO 변환만 담당하고 업무 규칙은 Application Service에 위임한다.
 */
@RestController
@RequestMapping("/api/v1/auth/phone-codes")
public class PhoneVerificationController {

    private final PhoneVerificationService phoneVerificationService;

    /** 휴대폰 인증 유스케이스를 처리할 Application Service를 주입받는다. */
    public PhoneVerificationController(PhoneVerificationService phoneVerificationService) {
        this.phoneVerificationService = phoneVerificationService;
    }

    /**
     * 새 인증번호를 발송하고 요청 ID, 만료시각, 재발송 가능시각을 반환한다.
     *
     * @param request 전화번호와 인증 목적을 포함한 검증된 요청 DTO
     * @return 인증번호 발송 결과
     */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SendPhoneCodeResponse sendPhoneCode(@Valid @RequestBody SendPhoneCodeRequest request) {
        PhoneCodeResult result = phoneVerificationService.sendPhoneCode(
            new SendPhoneCodeCommand(request.phone(), request.purpose())
        );
        return SendPhoneCodeResponse.from(result);
    }

    /**
     * 요청 ID와 6자리 인증번호를 검증하고 가입·복구용 verificationToken을 반환한다.
     *
     * @param request 인증 요청 ID와 사용자가 입력한 인증번호
     * @return 서명된 일회성 검증 토큰과 만료시각
     */
    @PostMapping("/verify")
    public VerifyPhoneCodeResponse verifyPhoneCode(@Valid @RequestBody VerifyPhoneCodeRequest request) {
        PhoneVerificationResult result = phoneVerificationService.verifyPhoneCode(
            new VerifyPhoneCodeCommand(request.requestId(), request.code())
        );
        return VerifyPhoneCodeResponse.from(result);
    }
}
