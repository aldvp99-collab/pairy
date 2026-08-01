# 10. 데이터, 보안, 테스트

## 필수 DB 제약

- Entity 테이블 공통 컬럼은 `id UUID`, `created_at TIMESTAMPTZ`, `updated_at TIMESTAMPTZ`를 기본으로 한다.
- UUID는 Hibernate, 생성·수정 시각은 JPA Auditing이 기록하며 예외 테이블은 migration 주석으로 이유를 남긴다.
- 문자열 길이·형식은 `VARCHAR(n)`과 `CHECK`를 우선하고 PostgreSQL 공백 패딩 타입인 `CHAR(n)`은 사용 근거가 있을 때만 선택한다.

- loginId, 정규화 전화번호, 닉네임 unique
- `(provider, providerSubject)`, `(postId, likerId)` unique
- `(roomId, participantId)`, 정렬된 1:1 member pair unique
- wallet operation idempotency key와 Store transaction unique
- message `(roomId, createdAt, id)` index
- feed `(status, type, category, createdAt, id)` index
- notification `(memberId, readAt, createdAt)` index

Flyway로만 스키마를 변경하고 local/prod에서 `ddl-auto=create/update`를 사용하지 않는다.
적용된 migration은 checksum 이력으로 취급해 수정하지 않고, 변경은 새 version의 migration으로 누적한다.

## Repository 기준

```java
Optional<Member> findActiveByLoginId(String normalizedLoginId);
Optional<Profile> findByMemberId(MemberId memberId);
Optional<Wallet> findByMemberIdForUpdate(MemberId memberId);
Optional<ChatRoom> findAccessibleRoom(ChatRoomId roomId, MemberId memberId);
Optional<ChatRoom> findDirectRoom(MemberId first, MemberId second);
```

목록은 `HobbyFeedQueryRepository`처럼 projection 전용 조회로 분리한다.
Repository가 상태를 변경하거나 최종 권한 판단을 대신하지 않는다.

## 보안

- 로그인, 인증번호, 복구, 신고, 게시 작성에 rate limit을 둔다.
- 비밀번호, token, 인증번호, 연락처, 채팅 본문, 문서 URL을 로그에 남기지 않는다.
- 운영자 API는 `ROLE_ADMIN`과 감사 로그를 요구한다.
- CORS는 허용된 개발/운영 origin으로 제한한다.
- 파일은 MIME, 크기, magic bytes, 악성코드를 검사하고 이미지는 재인코딩한다.
- 개인정보 보관·파기는 확정된 약관 버전과 일치시킨다.

## 단위 테스트

- 프로필 필드와 비밀번호 validation
- Wallet debit/credit/lock/settle 경계값
- Like 상태 전이, ChatRoom 정원과 참여자 권한
- 인증번호 만료와 시도 제한

## PostgreSQL 통합 테스트

- unique/index/locking 동작
- 실패 시 지갑 차감 rollback
- 같은 idempotency key 동시 호출 시 1회 차감
- 동시 좋아요 count 정합성
- 그룹 마지막 자리 동시 참가 시 정원 준수
- token 만료, refresh 회전과 폐기

Testcontainers PostgreSQL을 사용하고 H2만으로 DB 동작을 보증하지 않는다.
