# 공통 구현 계약

모든 `tasks/*.md` 작업에 강제 적용한다. 작업자는 이 파일과 해당 작업이 지정한 도메인 문서를 먼저 읽는다.

## 기술과 구조

- Spring Boot 4.1.0, Java 21, Gradle, PostgreSQL을 유지한다.
- 패키지는 `com.pairy.backend.<feature>` 아래 `presentation/application/domain/infrastructure`로 나눈다.
- Controller → Application Service → Domain/Repository 방향만 허용한다.
- Entity를 API에 노출하지 않고 request/response record를 사용한다.
- 쓰기는 `@Transactional`, 읽기는 `@Transactional(readOnly = true)`로 둔다.

## API와 오류

- Base path는 `/api/v1`, 인증 사용자는 security principal에서 얻는다.
- 생성 201, 조회·수정 200, 본문 없는 성공 204를 사용한다.
- 목록은 cursor 기반이며 기본 20, 최대 100이다.
- 오류는 `code`, `message`, `fieldErrors`, `traceId` 구조로 반환한다.
- 도메인 오류는 `DomainException(ErrorCode)`으로 표현하고 전역 advice에서 HTTP로 변환한다.
- 입력 오류 400, 인증 401, 권한 403, 없음 404, 충돌 409, 조건 불충족 422다.

## 데이터

- 외부 공개 ID는 UUID, 시간은 UTC `Instant`를 사용한다.
- JPA Entity 테이블은 특별한 사유가 없으면 `id UUID PRIMARY KEY`, `created_at TIMESTAMPTZ NOT NULL`, `updated_at TIMESTAMPTZ NOT NULL`을 공통 컬럼으로 둔다.
- UUID는 Hibernate가 INSERT 전에 생성하고, 생성·수정 시각은 JPA Auditing이 기록한다. DB 기본값과 애플리케이션 생성 방식을 한 테이블에서 혼용하지 않는다.
- append-only 원장이나 순수 연결 테이블처럼 `updated_at`이 의미 없는 예외는 해당 migration에 생략 이유를 주석으로 남긴다.
- 테이블·컬럼·constraint·index 이름은 PostgreSQL `snake_case`를 사용한다.
- Java `String`은 기본적으로 `VARCHAR(n)` 또는 `TEXT`에 매핑한다. 고정 형식은 `CHAR(n)` 대신 `VARCHAR(n)`과 `CHECK`로 검증해 PostgreSQL `bpchar`와 Hibernate 타입 불일치를 피한다.
- schema 변경은 `src/main/resources/db/migration/V{n}__*.sql` Flyway migration으로만 한다.
- 한 번이라도 적용된 versioned migration은 수정·삭제·이름 변경하지 않는다. 변경이 필요하면 다음 번호 migration에서 `ALTER` 또는 보정 작업을 추가한다.
- Flyway는 적용 파일의 version과 checksum을 `flyway_schema_history`에 기록한다. 기존 파일을 바꾸면 이미 적용한 DB와 신규 DB의 이력이 달라지고 checksum validation이 실패할 수 있다.
- FK, unique, check, 조회 index를 DB에도 정의한다.
- 삭제가 감사·신고 증거에 영향을 주면 `deleted_at`을 사용하는 soft delete로 처리한다.
- local/prod `ddl-auto`는 `validate`, 테스트는 Testcontainers PostgreSQL을 기준으로 한다. Hibernate가 schema를 생성하거나 수정하게 하지 않는다.

## 보안과 정합성

- path/body의 memberId, 가격, 잔액, role을 신뢰하지 않는다.
- 비밀번호·token·인증번호·연락처·채팅 본문을 로그에 남기지 않는다.
- 결제/재화/중복 생성 요청은 `Idempotency-Key`와 DB unique constraint를 사용한다.
- 재화 차감과 대상 생성은 한 트랜잭션에서 성공하거나 함께 rollback한다.
- 목록과 단건 모두 차단·탈퇴·정지·소유권을 검사한다.

## 구현 방식

- 기존 코드와 사용자 변경을 보존하고 필요한 파일만 수정한다.
- 작업 범위 밖 기능은 TODO adapter/interface로 두되 가짜 성공 처리를 운영 코드에 넣지 않는다.
- Lombok은 선택 사항이며 핵심 도메인 규칙을 annotation에 숨기지 않는다.
- 새 공개 API와 핵심 타입에는 짧은 JavaDoc 또는 명확한 이름을 사용한다.

## 테스트와 검증

- 도메인 단위 테스트, Service 통합 테스트, Controller 계약 테스트를 추가한다.
- 성공·validation·권한·없음·중복·rollback을 최소 검증한다.
- 동시성/멱등성이 있는 작업은 동시 요청 테스트를 포함한다.
- 기본 검증 명령은 `cd backend && ./gradlew clean test`다.
- 마지막 응답에는 구현 내용, migration, API, 테스트 결과, 남은 TODO를 보고한다.

## 작업 중 결정 원칙

- 명세와 코드가 충돌하면 기존 동작을 조사하고 안전한 최소 변경을 선택한다.
- 제품 정책이 없어 결과가 크게 달라지면 임의 확정하지 말고 blocker로 보고한다.
- 사소한 클래스명·내부 구현은 이 계약 범위에서 합리적으로 결정한다.
