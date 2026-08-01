# 작업 00 — 백엔드 공통 기반

## 먼저 읽을 문서

- `../shared/implementation-contract.md`
- `../01-scope-and-architecture.md`, `../02-common-api.md`, `../10-data-security-test.md`

## 목표와 선행 조건

후속 도메인이 같은 규칙으로 구현될 수 있는 실행·보안·DB·오류 기반을 만든다. 선행 작업은 없다.

## 구현 범위

- Gradle에 Security, OAuth2 resource server/JWT, Flyway, springdoc, Testcontainers PostgreSQL을 추가한다.
- local/test/prod profile 설정을 분리하고 secret은 환경변수로만 받는다.
- `common`에 `BaseEntity`, `ErrorCode`, `DomainException`, 오류 DTO, 전역 advice를 만든다.
- UUID ID와 `Instant` auditing, cursor 공통 타입을 만든다.
- 인증 없는 health endpoint와 인증 principal 타입을 준비한다.
- 테스트용 PostgreSQL container 설정과 첫 Flyway migration을 만든다.

## 공개 계약

```java
record AuthenticatedMember(UUID memberId, Set<String> roles) {}
record ApiError(String code, String message, List<FieldError> fieldErrors, String traceId) {}
record CursorPage(String cursor, int size) {}
record SliceResult<T>(List<T> items, String nextCursor, boolean hasNext) {}
```

`GET /actuator/health`만 공개한다. `/api/v1/auth/**` 외 `/api/v1/**`는 인증을 요구한다.

## 제외 범위

회원가입, 실제 token 발급, 기능별 Entity/API는 만들지 않는다.

## 필수 테스트

- context load와 Flyway migration 성공
- 공개 endpoint 200, 보호 endpoint 미인증 401
- validation/domain/not-found 예외의 공통 JSON 계약
- test가 H2가 아니라 PostgreSQL container에서 실행됨

## 완료 조건

- `./gradlew clean test`가 통과한다.
- 애플리케이션이 local profile로 기동되고 migration이 적용된다.
- README에 필요한 환경변수와 실행법을 기록한다.

## 현재 구현 상태

- Security/JWT 기반, 공통 오류, JPA Auditing, local/test/prod datasource, Flyway와 Testcontainers PostgreSQL이 구현되어 있다.
- `V1__init.sql`은 확장 없이 UUID를 Hibernate에서 생성한다는 기반 결정을 기록한다.
- local `pairy` DB 기동, Flyway 적용, `/actuator/health`의 liveness/readiness `UP`을 확인했다.
- local JWT 키는 프로세스마다 메모리에서 임시 생성하며, prod는 `JWT_ISSUER_URI`의 공개키 구성을 사용한다.
- Spring Boot 4.1 호환 버전을 확정하지 못한 springdoc-openapi는 아직 TODO다. 따라서 OpenAPI까지 포함한 작업 00의 최종 완료 판정은 보류한다.
