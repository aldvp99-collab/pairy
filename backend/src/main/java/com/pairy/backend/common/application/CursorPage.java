package com.pairy.backend.common.application;

/**
 * 커서 기반 페이징 요청 파라미터.
 * cursor는 다음 페이지의 시작 위치를 나타내는 불투명 문자열이며, null이면 첫 페이지를 의미한다.
 */
public record CursorPage(String cursor, int size) {

    /**
     * 외부 요청으로부터 CursorPage를 생성한다.
     * size는 최솟값 1, 최댓값 100으로 자동 제한된다.
     */
    public static CursorPage of(String cursor, int size) {
        int clampedSize = Math.clamp(size, 1, 100);
        return new CursorPage(cursor, clampedSize);
    }

    /** cursor 없이 기본 페이지 크기(20)로 첫 페이지를 요청할 때 사용한다. */
    public static CursorPage defaultPage() {
        return new CursorPage(null, 20);
    }
}
