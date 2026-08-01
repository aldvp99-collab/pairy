package com.pairy.backend.common.presentation;

import java.util.List;

public record ApiError(String code, String message, List<FieldError> fieldErrors, String traceId) {}
