# 02. 공통 API 계약

## 기본 규칙

- Base path: `/api/v1`
- JSON과 `Authorization: Bearer {accessToken}` 사용
- 생성 `201`, 조회/수정 `200`, 본문 없는 성공 `204`
- 목록은 `cursor`, `size`를 사용하며 기본 20, 최대 100이다.

```json
{
  "data": [],
  "meta": { "nextCursor": "opaque", "hasNext": true }
}
```

## 오류 응답

```json
{
  "code": "WALLET_INSUFFICIENT_BALANCE",
  "message": "드링크가 부족합니다.",
  "fieldErrors": [{ "field": "password", "reason": "형식 오류" }],
  "traceId": "..."
}
```

| HTTP | 조건 |
|---|---|
| 400 | JSON, enum, 파라미터 오류 |
| 401 | token 없음·만료·위조 |
| 403 | 소유권 없음, 정지 계정 |
| 404 | 리소스 없음 또는 존재를 숨겨야 함 |
| 409 | 중복, 잘못된 상태 전이 |
| 422 | 잔액 부족 등 비즈니스 조건 불충족 |
| 429 | 인증·로그인·작성 횟수 제한 |

`@RestControllerAdvice`가 예외를 변환하며 stack trace와 내부 메시지를 노출하지 않는다.

## 멱등성

드링크 사용, 구매 검증, 호감 전송, 채팅방 생성은 `Idempotency-Key`를 요구한다.
서버는 `(memberId, operation, key)`에 unique constraint를 두고 최초 결과를 재사용한다.

```java
record CursorPage(String cursor, int size) {}
record IdempotencyKey(String value) {}
record SliceResult<T>(List<T> items, String nextCursor, boolean hasNext) {}
```

## Validation과 권한

- 형식 검증은 request DTO annotation으로 수행한다.
- 소유권과 상태 검증은 Application Service에서 수행한다.
- path에 memberId가 있더라도 수정 주체는 인증 principal로 판단한다.
- 클라이언트가 보낸 금액, 잔액, 역할, 작성자 ID는 무시한다.

## 파일 업로드

1. 서버가 사용자와 용도에 귀속된 presigned URL을 발급한다.
2. 앱이 Object Storage에 직접 업로드한다.
3. 앱이 object key를 서버에 등록한다.
4. 서버가 소유권, MIME, 크기, magic bytes를 검증한다.

등록되지 않은 object는 수명주기 정책으로 제거한다.

