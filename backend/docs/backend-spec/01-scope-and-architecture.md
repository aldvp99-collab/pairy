# 01. 범위와 아키텍처

## 현재 상태

- 공통 오류 응답, Security filter chain, local JWT decoder, JPA Auditing과 cursor 공통 타입이 구현되어 있다.
- local/test/prod datasource profile, Flyway, PostgreSQL 드라이버와 Testcontainers PostgreSQL 테스트 기반이 있다. H2는 사용하지 않는다.
- local PostgreSQL의 `pairy` DB에 V1~V3 migration 적용과 `/actuator/health` 응답을 확인했다.
- 첫 인증 기능으로 `phone_verification` Entity·Repository·Service·API와 보안 저장 adapter가 구현되어 있다.
- 가입·로그인·프로필을 포함한 나머지 MVP 도메인은 아직 구현 전이다.

## MVP 필수 기능

- 자체 계정 가입/로그인, 휴대폰 인증, 토큰 갱신
- 프로필 온보딩/조회/수정과 사진
- 추천, 프로필 유료 열람, 호감
- 취미그램·취미노트·댓글·좋아요
- 1:1/그룹 채팅과 메시지 영속화
- 드링크 지갑, 충전 검증, 거래 원장, 보증금
- 신고, 차단, 학교·직장 인증, 설정, 탈퇴

소셜 로그인 전체, 실제 음성 미디어, AI 셀카 분석, 관리자 UI는 2차 범위다.

## 추가 기반 모듈

- Spring Security와 JWT 또는 동등한 세션 체계
- Flyway, springdoc-openapi, Testcontainers PostgreSQL
- 채팅 실시간 전송용 WebSocket
- Object Storage, SMS, 이메일, 푸시, 결제 검증 adapter

개발 환경에서는 외부 adapter를 fake 구현으로 교체한다. 파일은 DB가 아닌 Object Storage에 저장한다.

## 기능 중심 패키지

```text
com.pairy.backend
├── common
├── auth
├── member
├── recommendation
├── like
├── hobby
├── chat
├── wallet
├── verification
├── moderation
├── notification
└── admin
```

각 기능은 `presentation`, `application`, `domain`, `infrastructure`로 나눈다.

## 계층 책임

| 계층 | 책임 |
|---|---|
| Controller | principal 식별, DTO 검증, 서비스 호출, HTTP 변환 |
| Application Service | 권한 확인, 유스케이스 조율, 트랜잭션 경계 |
| Domain | 상태 전이, 불변식, 금액 계산 |
| Repository | 엔티티 저장과 목적이 드러나는 조회 |

Controller는 Repository를 직접 호출하지 않는다. Entity는 API 응답으로 직접 반환하지 않는다.

## 메서드 규칙

- 명령은 `create`, `send`, `change`, `spend`, `complete`, `withdraw`로 표현한다.
- 단건 조회는 `get`, 목록은 `find` 또는 `search`를 사용한다.
- 쓰기는 `@Transactional`, 읽기는 `@Transactional(readOnly = true)`를 기본으로 한다.
- Repository 단건 조회만 `Optional`을 반환하고 Service는 명시적 예외로 변환한다.
- ID는 UUID, 시간 저장은 UTC `Instant`, 외부 표현은 ISO-8601을 사용한다.
