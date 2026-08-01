# 05. 추천, 프로필 열람, 호감

## 추천과 유료 열람

- 이미 노출되었거나 차단·신고·탈퇴한 사용자를 추천에서 제외한다.
- `RecommendationExposure`는 viewer, target, batchDate, source를 기록한다.
- `ProfileUnlock`은 viewer와 target별 최초 열람 거래를 기록한다.

| Method | Path | Service method |
|---|---|---|
| GET | `/recommendations/daily` | `getDailyRecommendations` |
| POST | `/recommendations/reroll` | `reroll` |
| POST | `/profiles/{targetId}/unlock` | `unlockProfile` |

```java
SliceResult<RecommendationCardView> getDailyRecommendations(MemberId id, CursorPage page);
RerollResult reroll(MemberId id, IdempotencyKey key);
ProfileUnlockResult unlockProfile(MemberId viewerId, MemberId targetId, IdempotencyKey key);
```

리롤 3개와 프로필 열람 5개 차감은 결과 저장과 같은 트랜잭션이다.
이미 해제한 프로필은 추가 차감 없이 `ALREADY_UNLOCKED`를 반환한다.

## 호감

`Like`는 sender, receiver, message, status, respondedAt을 가진다.
상태는 `SENT`, `ACCEPTED`, `DECLINED`, `DEFERRED`다.

| Method | Path | 설명 |
|---|---|---|
| POST | `/likes` | 메시지와 호감 전송 |
| GET | `/likes/received` | 받은 호감 |
| GET | `/likes/sent` | 보낸 호감 |
| POST | `/likes/{id}/accept` | 수락 |
| POST | `/likes/{id}/defer` | 보류 |
| POST | `/likes/{id}/decline` | 거절 |

```java
LikeView sendLike(MemberId senderId, SendLikeCommand command, IdempotencyKey key);
SliceResult<LikeCardView> getReceived(MemberId id, LikeStatus status, CursorPage page);
SliceResult<LikeCardView> getSent(MemberId id, LikeStatus status, CursorPage page);
LikeView accept(MemberId receiverId, LikeId likeId);
LikeView defer(MemberId receiverId, LikeId likeId);
LikeView decline(MemberId receiverId, LikeId likeId);
```

## 규칙

- 동일 발신자→수신자의 활성 호감은 하나만 허용한다.
- 본인, 차단 관계, 정지·탈퇴 회원에게 보낼 수 없다.
- 호감 생성과 5 드링크 차감, 알림 outbox 기록은 같은 트랜잭션이다.
- 수락된 호감만 1:1 대화 가능 관계를 만든다.

