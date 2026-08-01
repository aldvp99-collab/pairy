# 작업 10 — 알림과 셀카 평가 요청

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../09-verification-moderation.md`
- 작업 00~09가 완료되어 있어야 한다.

## 알림 모델과 API

`notification`: member_id, type, title, body, resource_type/id, read_at, created_at.

- `GET /notifications`, `GET /notifications/unread-counts`
- `PUT /notifications/{id}/read`, `PUT /notifications/read-all`

```java
SliceResult<NotificationView> getNotifications(MemberId id, CursorPage page);
UnreadCounts getUnreadCounts(MemberId id);
void markRead(MemberId id, NotificationId notificationId);
void markAllRead(MemberId id);
```

호감·메시지·댓글·인증 결과 트랜잭션은 outbox event를 저장한다.
worker가 event를 notification으로 만들고 `PushSender` port를 호출한다. 중복 event 처리를 방지한다.

## 셀카 평가 모델과 API

`selfie_assessment`: member_id, status, wallet_transaction_id, result, failure_reason, timestamps.
`selfie_assessment_photo`: assessment_id, object_key, order_no.

- `POST /selfie-assessments/presign`
- `POST /selfie-assessments`와 Idempotency-Key
- `GET /selfie-assessments/{id}`

```java
SelfieAssessmentView request(MemberId id, RequestAssessmentCommand command, IdempotencyKey key);
SelfieAssessmentView get(MemberId id, AssessmentId assessmentId);
void complete(AssessmentId id, AssessmentResult result);
void failAndRefund(AssessmentId id, FailureReason reason);
```

## 규칙과 테스트

- 본인 알림/평가만 조회하며 읽음 API는 멱등하다.
- 셀카 3~5장과 소유권을 검사하고 요청 시 9 드링크를 한 번 차감한다.
- worker 실패 환불도 한 번만 실행한다.
- outbox 중복, unread count, 타인 접근, 요청 rollback, 실패 환불을 테스트한다.
- migration/OpenAPI/전체 테스트 통과가 완료 조건이다.

