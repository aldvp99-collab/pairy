package com.pairy.backend.auth.application;

import com.pairy.backend.common.domain.DomainException;
import com.pairy.backend.common.domain.ErrorCode;

/**
 * 인증번호 불일치를 표현하는 예외다.
 * 실패 횟수는 보존해야 하므로 Application Service가 이 예외에 대해서만 트랜잭션을 커밋한다.
 */
public class PhoneCodeMismatchException extends DomainException {

    /** 외부에는 코드가 일치하지 않는다는 제한된 메시지만 전달한다. */
    public PhoneCodeMismatchException() {
        super(ErrorCode.AUTH_CODE_MISMATCH);
    }
}
