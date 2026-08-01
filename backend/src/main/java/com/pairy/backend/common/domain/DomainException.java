package com.pairy.backend.common.domain;

/**
 * 비즈니스 규칙 위반을 표현하는 기반 예외.
 * Application Service에서 발생시키면 GlobalExceptionHandler가 ErrorCode에 맞는 HTTP 응답으로 변환한다.
 */
public class DomainException extends RuntimeException {

    private final ErrorCode errorCode;

    /** ErrorCode의 기본 메시지를 그대로 사용한다. */
    public DomainException(ErrorCode errorCode) {
        // writableStackTrace=false: 예상된 도메인 예외는 스택 트레이스를 수집하지 않아 GC 부담을 줄인다.
        // GlobalExceptionHandler가 DomainException을 로그에 남기지 않으므로 스택 트레이스는 실제로 사용되지 않는다.
        super(errorCode.getDefaultMessage(), null, true, false);
        this.errorCode = errorCode;
    }

    /** 기본 메시지 대신 더 구체적인 메시지를 지정할 때 사용한다. */
    public DomainException(ErrorCode errorCode, String message) {
        super(message, null, true, false);
        this.errorCode = errorCode;
    }

    /** HTTP 상태 결정에 사용할 ErrorCode를 반환한다. */
    public ErrorCode getErrorCode() { return errorCode; }
}
