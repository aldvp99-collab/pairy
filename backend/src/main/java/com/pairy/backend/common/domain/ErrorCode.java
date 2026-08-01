package com.pairy.backend.common.domain;

import org.springframework.http.HttpStatus;

/**
 * 도메인 전체에서 사용하는 오류 코드.
 * 각 코드는 HTTP 상태와 기본 메시지를 포함한다.
 * GlobalExceptionHandler가 이 코드를 바탕으로 클라이언트에 반환할 HTTP 상태를 결정한다.
 */
public enum ErrorCode {
    INVALID_INPUT(HttpStatus.BAD_REQUEST, "입력이 올바르지 않습니다."),       // 400: 형식·enum·파라미터 오류
    AUTH_INVALID_PHONE(HttpStatus.BAD_REQUEST, "휴대폰 번호 형식이 올바르지 않습니다."), // 400: E.164 정규화 불가
    UNAUTHORIZED(HttpStatus.UNAUTHORIZED, "인증이 필요합니다."),               // 401: 토큰 없음·만료·위조
    FORBIDDEN(HttpStatus.FORBIDDEN, "접근 권한이 없습니다."),                  // 403: 소유권 없음, 정지 계정
    NOT_FOUND(HttpStatus.NOT_FOUND, "리소스를 찾을 수 없습니다."),             // 404: 리소스 없음
    CONFLICT(HttpStatus.CONFLICT, "이미 존재하거나 충돌하는 요청입니다."),      // 409: 중복, 잘못된 상태 전이
    UNPROCESSABLE(HttpStatus.UNPROCESSABLE_ENTITY, "비즈니스 조건을 충족하지 못했습니다."), // 422: 잔액 부족 등
    AUTH_CODE_MISMATCH(HttpStatus.UNPROCESSABLE_ENTITY, "인증번호가 일치하지 않습니다."), // 422: 코드 불일치
    AUTH_CODE_EXPIRED(HttpStatus.UNPROCESSABLE_ENTITY, "인증번호가 만료되었습니다."), // 422: 유효시간 초과
    AUTH_VERIFICATION_TOKEN_INVALID(HttpStatus.UNPROCESSABLE_ENTITY, "휴대폰 검증 토큰이 유효하지 않습니다."), // 422
    RATE_LIMITED(HttpStatus.TOO_MANY_REQUESTS, "요청이 너무 많습니다."),       // 429: 횟수 제한 초과
    AUTH_CODE_RATE_LIMITED(HttpStatus.TOO_MANY_REQUESTS, "인증번호 요청 또는 확인 횟수를 초과했습니다."), // 429
    INTERNAL_ERROR(HttpStatus.INTERNAL_SERVER_ERROR, "서버 오류가 발생했습니다."); // 500: 예상치 못한 오류

    private final HttpStatus httpStatus;
    private final String defaultMessage;

    ErrorCode(HttpStatus httpStatus, String defaultMessage) {
        this.httpStatus = httpStatus;
        this.defaultMessage = defaultMessage;
    }

    /** 이 오류 코드에 대응하는 HTTP 상태 코드를 반환한다. */
    public HttpStatus getHttpStatus() { return httpStatus; }

    /** 클라이언트에 전달할 기본 오류 메시지를 반환한다. */
    public String getDefaultMessage() { return defaultMessage; }
}
