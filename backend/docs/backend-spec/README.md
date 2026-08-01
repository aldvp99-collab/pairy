# Pairy 백엔드 기능 명세

> Spring Boot 4.1.0 / Java 21 / PostgreSQL 기준

이 폴더는 `pairy-spec.md`의 모바일 목업 기능을 실제 백엔드로 이전하기 위한 구현 계약이다.
각 문서는 100줄 미만이며, 필요한 주제만 선택해서 읽을 수 있다.

## 읽는 순서

1. [01-scope-and-architecture.md](01-scope-and-architecture.md): 범위와 계층 책임
2. [02-common-api.md](02-common-api.md): 모든 API에 적용할 공통 계약
3. 구현하려는 도메인의 문서
4. [10-data-security-test.md](10-data-security-test.md): DB·보안·테스트 기준
5. [11-roadmap-and-decisions.md](11-roadmap-and-decisions.md): 구현 순서와 미확정 정책

## AI에게 구현을 맡길 때

설계 문서 대신 [tasks/README.md](tasks/README.md)의 작업 지시서를 번호순으로 하나씩 전달한다.
각 작업 파일은 필요한 공통 계약과 도메인 문서를 스스로 읽도록 지시한다.
한 작업의 테스트와 완료 조건이 충족된 뒤 다음 작업으로 진행한다.

## 현재 구현 체크포인트

- 작업 00 공통 기반은 local PostgreSQL/Flyway/JPA/Security/health까지 동작한다. springdoc-openapi는 남아 있다.
- 작업 01 휴대폰 인증은 코드와 V2~V3 migration이 구현됐고 local DB에 적용됐다. 제한·rollback 추가 테스트, 운영 SMS/OpenAPI와 V3 이후 전체 Gradle 테스트 확인이 남아 있다.
- 현재 migration 순서는 `V1__init.sql` → `V2__create_phone_verification.sql` → `V3__change_phone_hash_to_varchar.sql`이다.
- 다음 작업 02로 넘어가기 전에 작업 00~01의 남은 완료 조건을 확인한다.

## 도메인 문서

| 문서 | 담당 기능 |
|---|---|
| [03-auth.md](03-auth.md) | 가입, 로그인, 토큰, 본인인증, 탈퇴 |
| [04-member-profile.md](04-member-profile.md) | 프로필, 사진, 설정, 차단 |
| [05-recommendation-like.md](05-recommendation-like.md) | 추천, 프로필 잠금 해제, 호감 |
| [06-hobby.md](06-hobby.md) | 취미그램, 취미노트, 댓글, 좋아요 |
| [07-chat-call.md](07-chat-call.md) | 1:1·그룹 채팅, 메시지, 보이스톡 |
| [08-wallet.md](08-wallet.md) | 드링크, 구매, 거래 원장, 보증금 |
| [09-verification-moderation.md](09-verification-moderation.md) | 학교·직장 인증, 신고, 알림, 셀카점수 |

## 문서 사용 규칙

- API 경로와 Application Service 메서드는 1차 구현 계약으로 취급한다.
- 변경 시 해당 문서, OpenAPI, 모바일 API 타입을 함께 수정한다.
- Controller는 HTTP 처리, Service는 유스케이스, Domain은 상태 규칙, Repository는 저장/조회만 담당한다.
- 모바일이 보내는 가격, 잔액, 권한 정보는 신뢰하지 않는다.
- 구현 완료 조건은 테스트 통과뿐 아니라 모바일 목업 state가 서버 데이터로 교체되는 것이다.
