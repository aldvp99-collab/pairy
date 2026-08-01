# 03. 인증과 계정

## 필요한 기능

- Pairy ID/비밀번호 가입과 로그인
- 휴대폰 인증번호 발송/검증
- access token 갱신, refresh token 회전과 폐기
- 아이디 찾기, 비밀번호 재설정/변경
- 소셜 provider 로그인, 로그아웃, 탈퇴

## 모델

- `Member`: loginId, passwordHash, phone, role, status, onboardingStatus
- `SocialAccount`: memberId, provider, providerSubject
- `RefreshToken`: tokenHash, expiresAt, revokedAt, deviceId, tokenFamily
- `PhoneVerification`: purpose, phoneHash, phoneEncrypted, codeHash, expiresAt, attempts, maxAttempts, verifiedAt, consumedAt
- `TermsAgreement`: documentType, version, agreedAt

비밀번호, 인증번호, refresh token 원문은 저장하지 않는다.
전화번호는 E.164로 정규화한 뒤 제한 조회용 SHA-256 해시와 보관용 AES-GCM 암호문으로 분리한다.

## API

| Method | Path | 설명 |
|---|---|---|
| POST | `/auth/phone-codes` | 인증번호 발송 |
| POST | `/auth/phone-codes/verify` | verificationToken 발급 |
| POST | `/auth/sign-up` | 자체 계정 생성 |
| POST | `/auth/login` | ID/비밀번호 로그인 |
| POST | `/auth/social/{provider}` | 소셜 로그인/연결 |
| POST | `/auth/token/refresh` | token 재발급 |
| POST | `/auth/logout` | 현재 refresh token 폐기 |
| POST | `/auth/recovery/login-id` | 마스킹 ID 조회 |
| POST | `/auth/recovery/password` | 비밀번호 재설정 |
| PATCH | `/me/password` | 비밀번호 변경 |
| DELETE | `/me` | 탈퇴 |

## Application Service

```java
PhoneCodeResult sendPhoneCode(SendPhoneCodeCommand command);
PhoneVerificationResult verifyPhoneCode(VerifyPhoneCodeCommand command);
AuthTokens signUp(SignUpCommand command);
AuthTokens login(LoginCommand command);
AuthTokens socialLogin(SocialLoginCommand command);
AuthTokens refresh(RotateTokenCommand command);
void logout(MemberId memberId, LogoutCommand command);
RecoveredLoginId recoverLoginId(RecoverLoginIdCommand command);
void resetPassword(ResetPasswordCommand command);
void changePassword(MemberId memberId, ChangePasswordCommand command);
void withdraw(MemberId memberId, WithdrawCommand command);
```

## 규칙

- `signUp`은 검증 완료된 일회용 verificationToken을 요구한다.
- loginId, 정규화 전화번호, `(provider, subject)`는 unique다.
- 비밀번호는 8~64자이며 영문·숫자·특수문자를 포함한다.
- 인증번호는 만료, 시도 횟수, 재발송 cooldown, 일일 제한을 둔다.
- refresh token 재사용 탐지 시 해당 token family를 모두 폐기한다.
- 탈퇴 즉시 모든 token을 폐기하고 추천·호감·신규 대화에서 제외한다.
