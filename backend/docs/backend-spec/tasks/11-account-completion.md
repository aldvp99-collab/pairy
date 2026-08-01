# 작업 11 — 계정 복구, 비밀번호, 탈퇴

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../03-auth.md`, `../11-roadmap-and-decisions.md`
- 작업 00~03과 휴대폰 인증이 완료되어 있어야 한다.

## API

- `POST /auth/recovery/login-id`: verificationToken → 마스킹 loginId
- `POST /auth/recovery/password`: verificationToken, newPassword → 204
- `PATCH /me/password`: currentPassword, newPassword → 204
- `DELETE /me`: reason, confirmation → 204

## Application Service

```java
RecoveredLoginId recoverLoginId(RecoverLoginIdCommand command);
void resetPassword(ResetPasswordCommand command);
void changePassword(MemberId id, ChangePasswordCommand command);
void withdraw(MemberId id, WithdrawCommand command);
```

## 규칙과 오류

- 복구 token purpose가 요청과 일치해야 하며 한 번만 소비한다.
- ID는 일부만 마스킹하고 계정 존재 여부를 과도하게 노출하지 않는다.
- 새 비밀번호는 가입 규칙을 따르고 기존 비밀번호와 달라야 한다.
- 비밀번호 변경·재설정 시 모든 refresh token family를 폐기한다.
- 탈퇴는 `WITHDRAWN` 전이, token 폐기, 노출 제외, 개인정보 파기 outbox를 한 트랜잭션으로 처리한다.
- 이미 탈퇴한 요청은 멱등하게 처리한다. 보존 데이터는 즉시 물리 삭제하지 않는다.

## 제품 정책 blocker

보증금·유료 구매가 남은 회원의 탈퇴 정산 정책이 없으면 실제 정산을 임의 구현하지 말고 탈퇴 차단 여부를 보고한다.

## 필수 테스트와 완료 조건

- 세 복구 purpose 혼용 거부, token 재사용 거부
- 현재 비밀번호 불일치, 약한/동일한 새 비밀번호
- 변경 후 모든 기존 token 거부
- 탈퇴 rollback, 재호출, 추천·로그인 제외와 outbox 생성
- OpenAPI/전체 테스트 통과

