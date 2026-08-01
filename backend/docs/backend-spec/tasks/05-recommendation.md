# 작업 05 — 추천과 프로필 유료 열람

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../05-recommendation-like.md`
- 작업 00~04가 완료되어 있어야 한다.

## 모델과 API

- `recommendation_exposure`: viewer_id, target_id, batch_date, source, exposed_at
- `profile_unlock`: viewer_id, target_id, wallet_transaction_id, unlocked_at
- `(viewer_id, target_id)` profile unlock unique를 둔다.
- `GET /recommendations/daily`, `POST /recommendations/reroll`
- `POST /profiles/{targetId}/unlock`

## Application Service

```java
SliceResult<RecommendationCardView> getDailyRecommendations(MemberId id, CursorPage page);
RerollResult reroll(MemberId id, IdempotencyKey key);
ProfileUnlockResult unlockProfile(MemberId viewer, MemberId target, IdempotencyKey key);
```

추천 카드에는 memberId, nickname, age, region, occupation, 대표 사진, hobbies, matchRate만 포함한다.

## 구현 규칙

- 본인, 차단 관계, 탈퇴·정지·비공개 회원, 이미 현재 batch에 노출된 회원을 제외한다.
- 1차 matchRate는 공통 취미 비율 등 문서화한 결정적 계산식으로 구현한다.
- 리롤은 3, 최초 프로필 해제는 5 드링크를 서버 가격으로 차감한다.
- 차감, exposure/unlock 저장은 같은 트랜잭션이다.
- 이미 해제한 프로필은 추가 차감 없이 같은 결과를 반환한다.
- 후보 부족은 오류가 아니라 빈 목록이다.

## 오류

- 대상 없음 `PROFILE_NOT_FOUND` 404
- 접근 불가 `PROFILE_NOT_ACCESSIBLE` 403 또는 존재를 숨겨야 하면 404
- 잔액 부족은 Wallet 오류를 그대로 사용한다.

## 필수 테스트와 완료 조건

- 모든 제외 조건과 안정적인 cursor
- 리롤/열람의 정확한 차감, rollback, idempotency
- 동시 unlock 요청도 한 번만 5 차감
- 공개 카드에 birthDate 등 민감 필드 없음
- migration/OpenAPI/전체 테스트 통과

