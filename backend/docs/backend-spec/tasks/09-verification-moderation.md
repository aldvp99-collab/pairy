# 작업 09 — 학교·직장 인증과 신고

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../09-verification-moderation.md`
- 작업 00~03이 완료되어 있고 관리자 role이 식별 가능해야 한다.

## 모델

- `member_verification`: kind, method, organization, email, evidenceKey, status, reviewer, reason
- `report`: reporter, targetType/id, reason, detail, status, resolver
- `member_sanction`: member, type, startsAt, endsAt, reason, admin
- 운영자 변경마다 `admin_audit_log`를 기록한다.

## API

- `POST /verifications/email/code|verify`
- `POST /verifications/documents/presign`, `POST /verifications/documents`
- `GET /me/verifications`
- `GET /admin/verifications`, `POST /admin/verifications/{id}/approve|reject`
- `POST /reports`, `GET /admin/reports`, `POST /admin/reports/{id}/resolve`
- `POST /admin/members/{id}/sanctions`

## Application Service

```java
VerificationView verifyOrganizationEmail(MemberId id, VerifyOrganizationCodeCommand command);
VerificationView submitDocument(MemberId id, SubmitDocumentCommand command);
VerificationView approve(AdminId admin, VerificationId id);
VerificationView reject(AdminId admin, VerificationId id, RejectCommand command);
ReportView submit(MemberId reporter, SubmitReportCommand command);
ReportView resolve(AdminId admin, ReportId id, ResolveReportCommand command);
SanctionView sanction(AdminId admin, MemberId target, SanctionCommand command);
```

## 규칙과 테스트

- 증빙 object는 신청자와 관리자만 접근하고 presigned URL은 짧게 만료한다.
- PENDING만 승인/반려할 수 있고 모든 관리자 API는 ROLE_ADMIN을 요구한다.
- 신고 target 존재·접근을 검증하고 반복 요청을 제한한다.
- 승인/반려 상태 전이, 타인 문서 접근, 일반 사용자 admin 접근, 감사 로그를 테스트한다.
- migration/OpenAPI/전체 테스트 통과가 완료 조건이다.

