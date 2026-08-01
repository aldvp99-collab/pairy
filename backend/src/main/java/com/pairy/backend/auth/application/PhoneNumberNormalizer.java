package com.pairy.backend.auth.application;

import com.pairy.backend.common.domain.DomainException;
import com.pairy.backend.common.domain.ErrorCode;
import org.springframework.stereotype.Component;

import java.util.regex.Pattern;

/**
 * 사용자 입력 전화번호를 국제 E.164 형식으로 정규화한다.
 * 현재 MVP 기본 국가는 대한민국이며 국내 0 접두사는 국가번호 +82로 변환한다.
 */
@Component
public class PhoneNumberNormalizer {

    private static final Pattern E164_PATTERN = Pattern.compile("^\\+[1-9]\\d{7,14}$");
    private static final Pattern SEPARATOR_PATTERN = Pattern.compile("[\\s()\\-]");

    /**
     * 공백·괄호·하이픈을 제거하고 한국 국내 번호 또는 국제 번호를 E.164로 변환한다.
     *
     * @param rawPhone 클라이언트가 입력한 전화번호
     * @return E.164 형식의 정규화 전화번호
     * @throws DomainException 지원하지 않거나 잘못된 번호 형식인 경우
     */
    public String normalize(String rawPhone) {
        if (rawPhone == null || rawPhone.isBlank()) {
            throw new DomainException(ErrorCode.AUTH_INVALID_PHONE);
        }

        String compact = SEPARATOR_PATTERN.matcher(rawPhone.trim()).replaceAll("");
        String normalized = compact.startsWith("0")
            ? "+82" + compact.substring(1)
            : compact;

        if (!E164_PATTERN.matcher(normalized).matches()) {
            throw new DomainException(ErrorCode.AUTH_INVALID_PHONE);
        }
        return normalized;
    }
}
