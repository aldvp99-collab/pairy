package com.pairy.backend.common.presentation;

import com.pairy.backend.common.domain.DomainException;
import com.pairy.backend.common.domain.ErrorCode;
import jakarta.validation.ConstraintViolationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.List;
import java.util.UUID;

/**
 * 모든 컨트롤러에서 발생하는 예외를 공통 ApiError 형식으로 변환하는 전역 핸들러.
 * 내부 스택 트레이스나 시스템 메시지는 클라이언트에 노출하지 않는다.
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    /**
     * @Valid 검증 실패 시 호출된다. (400)
     * 어떤 필드가 왜 실패했는지 fieldErrors 배열로 상세하게 반환한다.
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> handleValidation(MethodArgumentNotValidException ex) {
        List<FieldError> fieldErrors = ex.getBindingResult().getFieldErrors().stream()
            .map(e -> new FieldError(e.getField(), e.getDefaultMessage()))
            .toList();
        return ResponseEntity.badRequest()
            .body(new ApiError(ErrorCode.INVALID_INPUT.name(), ErrorCode.INVALID_INPUT.getDefaultMessage(), fieldErrors, traceId()));
    }

    /**
     * 요청 바디의 JSON 파싱이 실패했을 때 호출된다. (400)
     * 파싱 오류의 세부 내용은 노출하지 않고 일반 메시지만 반환한다.
     */
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiError> handleMessageNotReadable(HttpMessageNotReadableException ex) {
        return ResponseEntity.badRequest()
            .body(new ApiError(ErrorCode.INVALID_INPUT.name(), "요청 형식이 올바르지 않습니다.", List.of(), traceId()));
    }

    /**
     * 컨트롤러 메서드 파라미터에 @Validated를 사용할 때 발생한다. (400)
     * propertyPath에서 마지막 세그먼트만 추출해 필드명으로 사용한다.
     */
    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiError> handleConstraintViolation(ConstraintViolationException ex) {
        List<FieldError> fieldErrors = ex.getConstraintViolations().stream()
            .map(v -> {
                String path = v.getPropertyPath().toString();
                String field = path.contains(".") ? path.substring(path.lastIndexOf('.') + 1) : path;
                return new FieldError(field, v.getMessage());
            })
            .toList();
        return ResponseEntity.badRequest()
            .body(new ApiError(ErrorCode.INVALID_INPUT.name(), ErrorCode.INVALID_INPUT.getDefaultMessage(), fieldErrors, traceId()));
    }

    /**
     * Application Service에서 발생시킨 DomainException을 처리한다.
     * ErrorCode에 담긴 HTTP 상태로 응답하고, 도메인 메시지를 그대로 클라이언트에 전달한다.
     */
    @ExceptionHandler(DomainException.class)
    public ResponseEntity<ApiError> handleDomain(DomainException ex) {
        ErrorCode code = ex.getErrorCode();
        return ResponseEntity.status(code.getHttpStatus())
            .body(new ApiError(code.name(), ex.getMessage(), List.of(), traceId()));
    }

    /**
     * 존재하지 않는 URL 경로로 요청이 들어올 때 호출된다. (404)
     * Spring MVC가 핸들러를 찾지 못하면 이 예외를 던진다.
     */
    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ApiError> handleNoResource(NoResourceFoundException ex) {
        return ResponseEntity.status(ErrorCode.NOT_FOUND.getHttpStatus())
            .body(new ApiError(ErrorCode.NOT_FOUND.name(), ErrorCode.NOT_FOUND.getDefaultMessage(), List.of(), traceId()));
    }

    /**
     * 위 핸들러가 처리하지 못한 모든 예외의 최종 안전망. (500)
     * 예외 내용을 서버 로그에만 기록하고 클라이언트에는 일반 메시지만 반환한다.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleUnexpected(Exception ex) {
        log.error("Unexpected error", ex);
        return ResponseEntity.internalServerError()
            .body(new ApiError(ErrorCode.INTERNAL_ERROR.name(), ErrorCode.INTERNAL_ERROR.getDefaultMessage(), List.of(), traceId()));
    }

    /** 각 오류 응답마다 고유한 추적 ID를 생성한다. 추후 분산 트레이싱으로 교체 예정. */
    private String traceId() {
        return UUID.randomUUID().toString();
    }
}
