# 작업 06 — 호감

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../05-recommendation-like.md`
- 작업 00~05가 완료되어 있어야 한다.

## 모델과 migration

`member_like`: sender_id, receiver_id, message, status, created_at, responded_at.
활성 sender→receiver 중복을 DB에서 방지하고 received/sent 목록 index를 둔다.

## API

- `POST /likes`: `{targetMemberId, message}`와 Idempotency-Key
- `GET /likes/received?status=&cursor=`, `GET /likes/sent?...`
- `POST /likes/{id}/accept|defer|decline`

## Application Service

```java
LikeView sendLike(MemberId sender, SendLikeCommand command, IdempotencyKey key);
SliceResult<LikeCardView> getReceived(MemberId id, LikeStatus status, CursorPage page);
SliceResult<LikeCardView> getSent(MemberId id, LikeStatus status, CursorPage page);
LikeView accept(MemberId receiver, LikeId id);
LikeView defer(MemberId receiver, LikeId id);
LikeView decline(MemberId receiver, LikeId id);
```

## 규칙과 오류

- 상태는 `SENT`, `ACCEPTED`, `DEFERRED`, `DECLINED`다.
- 본인, 차단, 탈퇴·정지 대상은 불가하고 메시지 길이를 제한한다.
- 전송 시 5 드링크 차감, Like 생성, 알림 outbox를 한 트랜잭션으로 처리한다.
- receiver만 응답 가능하다. 최종 응답 후 재응답은 `LIKE_ALREADY_RESPONDED` 409다.
- 중복 활성 호감은 `LIKE_ALREADY_EXISTS` 409, 없는 호감은 404다.
- `ACCEPTED`는 후속 채팅이 검사할 대화 가능 관계가 된다.

## 필수 테스트와 완료 조건

- 전송·목록·세 상태 전이와 권한
- 자기 자신/차단/중복/잘못된 상태 전이
- 차감 실패·저장 실패 rollback과 같은 key 1회 차감
- 목록에서 공개 가능한 프로필 필드만 반환
- migration/OpenAPI/전체 테스트 통과

