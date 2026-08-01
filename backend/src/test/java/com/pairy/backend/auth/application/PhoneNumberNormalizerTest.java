package com.pairy.backend.auth.application;

import com.pairy.backend.common.domain.DomainException;
import com.pairy.backend.common.domain.ErrorCode;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/** 대한민국 국내 번호와 국제 번호의 E.164 정규화 규칙을 검증한다. */
class PhoneNumberNormalizerTest {

    private final PhoneNumberNormalizer normalizer = new PhoneNumberNormalizer();

    /** 하이픈이 포함된 한국 휴대폰 번호가 +82 국제 형식으로 변환되는지 확인한다. */
    @Test
    void normalizesKoreanMobileNumber() {
        assertThat(normalizer.normalize("010-1234-5678")).isEqualTo("+821012345678");
    }

    /** 이미 유효한 E.164 번호는 변경하지 않고 반환하는지 확인한다. */
    @Test
    void keepsValidE164Number() {
        assertThat(normalizer.normalize("+821012345678")).isEqualTo("+821012345678");
    }

    /** 문자 등 지원하지 않는 형식이 들어오면 지정된 도메인 오류를 반환하는지 확인한다. */
    @Test
    void rejectsInvalidPhoneNumber() {
        assertThatThrownBy(() -> normalizer.normalize("phone-number"))
            .isInstanceOfSatisfying(DomainException.class, ex ->
                assertThat(ex.getErrorCode()).isEqualTo(ErrorCode.AUTH_INVALID_PHONE));
    }
}
