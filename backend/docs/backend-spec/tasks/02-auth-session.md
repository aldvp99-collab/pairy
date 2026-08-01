# 작업 02 — 가입, 로그인, 세션

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../03-auth.md`
- 작업 00~01이 완료되어 있어야 한다.

## 모델과 migration

- `member`: id, login_id, password_hash, phone_hash/encrypted, role, status, onboarding_status, timestamps
- `refresh_token`: member_id, token_hash, family_id, device_id, expires_at, revoked_at
- `terms_agreement`: member_id, document_type, version, agreed_at
- login_id, phone_hash, token_hash에 unique를 둔다.

## API

- `POST /auth/sign-up`: loginId, password, verificationToken, 약관 버전 → token과 member 요약
- `POST /auth/login`: loginId, password, deviceId → token과 member 요약
- `POST /auth/token/refresh`: refreshToken, deviceId → 회전된 token
- `POST /auth/logout`: refreshToken → 204

## Application Service

```java
AuthTokens signUp(SignUpCommand command);
AuthTokens login(LoginCommand command);
AuthTokens refresh(RotateTokenCommand command);
void logout(MemberId memberId, LogoutCommand command);
```

## 규칙과 오류

- loginId 정규화 후 unique, 비밀번호는 8~64자·영문·숫자·특수문자다.
- signUp은 `SIGN_UP` verificationToken을 한 번만 소비한다.
- 비밀번호는 Spring Security `PasswordEncoder`로 해시한다.
- access token 15분, refresh token 정책은 설정값으로 관리한다.
- refresh token을 회전하고 폐기 token 재사용 시 family 전체를 폐기한다.
- 중복 `AUTH_LOGIN_ID_DUPLICATED`/`AUTH_PHONE_DUPLICATED` 409다.
- 자격 불일치는 정보 노출 없이 `AUTH_INVALID_CREDENTIALS` 401로 통일한다.

## 제외 범위

소셜 로그인, 계정 복구, 탈퇴는 후속 작업이다.

## 필수 테스트와 완료 조건

- 정상 가입/로그인/갱신/로그아웃
- 중복 가입, 약한 비밀번호, 잘못되거나 재사용한 verificationToken
- refresh 회전·재사용 탐지, 정지 회원 로그인 거부
- 보호 API에서 memberId principal 복원
- 전체 테스트 통과와 OpenAPI 반영

