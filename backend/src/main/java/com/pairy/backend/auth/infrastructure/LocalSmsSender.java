package com.pairy.backend.auth.infrastructure;

import com.pairy.backend.auth.application.SmsSender;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

/**
 * local/test 환경에서 외부 SMS 호출을 생략하는 개발용 Adapter다.
 * 전화번호와 인증번호는 민감정보이므로 로그에도 출력하지 않는다.
 */
@Component
@Profile({"local", "test"})
public class LocalSmsSender implements SmsSender {

    private static final Logger log = LoggerFactory.getLogger(LocalSmsSender.class);

    /** 실제 발송 대신 SMS 연동이 생략됐다는 사실만 기록한다. */
    @Override
    public void sendVerificationCode(String normalizedPhone, String code) {
        log.info("Local SMS delivery skipped; configure a real SMS adapter outside local/test profiles");
    }
}
