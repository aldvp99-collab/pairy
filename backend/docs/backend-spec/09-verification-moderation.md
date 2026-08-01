# 09. 인증, 신고, 알림, 셀카점수

## 직장·학교 인증

`MemberVerification`은 kind, method, organization, evidenceKey, status, reviewer를 가진다.

| Method | Path | 설명 |
|---|---|---|
| POST | `/verifications/email/code` | 조직 이메일 코드 발송 |
| POST | `/verifications/email/verify` | 이메일 인증 완료 |
| POST | `/verifications/documents/presign` | 증빙 업로드 URL |
| POST | `/verifications/documents` | 심사 신청 |
| GET | `/me/verifications` | 내 상태 조회 |
| GET | `/admin/verifications` | 심사 목록 |
| POST | `/admin/verifications/{id}/approve` | 승인 |
| POST | `/admin/verifications/{id}/reject` | 반려 |

```java
void sendOrganizationEmailCode(MemberId id, SendOrganizationCodeCommand command);
VerificationView verifyOrganizationEmail(MemberId id, VerifyOrganizationCodeCommand command);
VerificationView submitDocument(MemberId id, SubmitDocumentCommand command);
VerificationView approve(AdminId adminId, VerificationId id);
VerificationView reject(AdminId adminId, VerificationId id, RejectCommand command);
```

## 신고와 제재

| Method | Path | 설명 |
|---|---|---|
| POST | `/reports` | 사용자·글·댓글·방·메시지 신고 |
| GET | `/admin/reports` | 신고 검색 |
| POST | `/admin/reports/{id}/resolve` | 조치/기각 |
| POST | `/admin/members/{id}/sanctions` | 경고·정지 |

신고 증거는 soft delete 이후에도 보존하며 운영자 작업은 감사 로그를 남긴다.

## 알림

| Method | Path | 설명 |
|---|---|---|
| GET | `/notifications` | 알림 목록 |
| GET | `/notifications/unread-counts` | 탭별 unread count |
| PUT | `/notifications/{id}/read` | 읽음 |
| PUT | `/notifications/read-all` | 모두 읽음 |

핵심 트랜잭션은 outbox만 기록하고 worker가 커밋 후 푸시를 전송한다.

## 셀카 점수

| Method | Path | 설명 |
|---|---|---|
| POST | `/selfie-assessments/presign` | 3~5장 업로드 URL |
| POST | `/selfie-assessments` | 9 드링크 차감 후 요청 |
| GET | `/selfie-assessments/{id}` | 상태/결과 |

처리 실패 시 내부 worker가 멱등하게 환불한다. 원본 사진 접근은 사용자와 분석 worker로 제한한다.

