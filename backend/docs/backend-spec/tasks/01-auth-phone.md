# 작업 01 — 휴대폰 인증

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../03-auth.md`
- 작업 00이 완료되어 있어야 한다.

## 목표

가입·계정 복구에서 재사용할 인증번호 발송과 검증 기능을 구현한다.

## 모델과 migration

`phone_verification`: id, purpose, phone_hash, phone_encrypted, code_hash, expires_at, attempts, max_attempts, verified_at, consumed_at, created_at, updated_at.
`(phone_hash, purpose, created_at)` 조회 index를 둔다.

- `V2__create_phone_verification.sql`: 테이블, 상태 check constraint, 제한 조회 index와 DB comment를 생성한다.
- `V3__change_phone_hash_to_varchar.sql`: PostgreSQL `CHAR(64)`/`bpchar`와 Hibernate `String` 검증 불일치를 `VARCHAR(64)`로 보정하고 64자리 소문자 SHA-256 check를 추가한다.
- V2는 이미 적용된 versioned migration이므로 수정하지 않는다. 신규 DB도 V1 → V2 → V3을 순서대로 적용해 동일한 최종 schema에 도달한다.

## API와 DTO

- `POST /api/v1/auth/phone-codes`: `{phone, purpose}` → `{requestId, expiresAt, resendAt}`
- `POST /api/v1/auth/phone-codes/verify`: `{requestId, code}` → `{verificationToken, expiresAt}`
- purpose: `SIGN_UP`, `RECOVER_LOGIN_ID`, `RESET_PASSWORD`

## 메서드와 port

```java
PhoneCodeResult sendPhoneCode(SendPhoneCodeCommand command);
PhoneVerificationResult verifyPhoneCode(VerifyPhoneCodeCommand command);
interface SmsSender { void sendVerificationCode(String phone, String code); }
```

운영 SMS adapter 대신 interface와 test fake를 구현한다. 인증번호와 token 원문은 저장하지 않는다.

## 규칙과 오류

- 전화번호를 E.164로 정규화한다. 지원하지 않는 형식은 `AUTH_INVALID_PHONE` 400이다.
- 유효시간 5분, 최대 시도 5회, 재발송 30초, 번호별 일일 제한을 둔다.
- 불일치 `AUTH_CODE_MISMATCH` 422, 만료 `AUTH_CODE_EXPIRED` 422다.
- 제한 초과 `AUTH_CODE_RATE_LIMITED` 429다.
- 검증 성공 시 10분 유효한 서명된 일회용 verificationToken을 발급한다.

## 필수 테스트

- 정상 발송/검증, 잘못된 형식, 불일치, 만료, 시도·재발송 제한
- SMS 실패 시 DB 발송 건이 성공 상태로 남지 않음
- 로그와 DB에 코드 원문이 없음

## 완료 조건

migration, API 문서, 테스트가 있고 `./gradlew clean test`가 통과한다.

## 현재 구현 상태

- Entity, Repository, Application Service, Controller와 request/response DTO가 구현되어 있다.
- 한국 번호의 E.164 정규화, SHA-256 조회 해시, AES-256-GCM 암호화, BCrypt 코드 해시를 적용했다.
- 5분 만료, 5회 시도, 30초 재발송 제한, UTC 일일 제한, 10분 verificationToken을 구현했다.
- local/test SMS adapter는 실제 발송과 민감정보 로그를 생략한다. 운영 SMS adapter는 아직 TODO다.
- 정규화·암호화 단위 테스트, API validation 테스트, migration·정상 검증·불일치 횟수 보존 통합 테스트를 작성했다.
- 만료, 최대 시도, 재발송·일일 제한, SMS 실패 rollback 테스트와 V3 이후 `./gradlew clean test` 최종 실행 결과 확인은 남아 있다.
- springdoc-openapi가 아직 없으므로 OpenAPI 문서 완료 조건은 남아 있다.
