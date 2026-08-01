package com.pairy.backend.common.application;

import java.util.List;

/**
 * 커서 기반 페이징 응답.
 * nextCursor가 null이면 마지막 페이지를 의미하며, hasNext는 nextCursor 존재 여부로 자동 결정된다.
 */
public record SliceResult<T>(List<T> items, String nextCursor, boolean hasNext) {

    /**
     * 조회된 항목 목록과 다음 페이지 커서로 SliceResult를 생성한다.
     * nextCursor가 null이면 hasNext는 false가 된다.
     */
    public static <T> SliceResult<T> of(List<T> items, String nextCursor) {
        return new SliceResult<>(items, nextCursor, nextCursor != null);
    }
}
