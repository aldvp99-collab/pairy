# 독립 작업 지시서 목록

각 파일을 AI에게 하나씩 전달해 구현한다. 번호는 의존 순서이며 건너뛸 때는 `선행 조건`을 먼저 확인한다.

| 순서 | 작업 | 결과 |
|---:|---|---|
| 00 | [00-foundation.md](00-foundation.md) | 공통 기반과 DB 환경 |
| 01 | [01-auth-phone.md](01-auth-phone.md) | 휴대폰 인증 |
| 02 | [02-auth-session.md](02-auth-session.md) | 가입·로그인·token |
| 03 | [03-member-profile.md](03-member-profile.md) | 온보딩·프로필·설정·차단 |
| 04 | [04-wallet.md](04-wallet.md) | 드링크 지갑과 원장 |
| 05 | [05-recommendation.md](05-recommendation.md) | 추천과 프로필 열람 |
| 06 | [06-like.md](06-like.md) | 호감과 응답 |
| 07 | [07-hobby.md](07-hobby.md) | 취미 게시글·댓글·좋아요 |
| 08 | [08-chat.md](08-chat.md) | 채팅방·메시지 |
| 09 | [09-verification-moderation.md](09-verification-moderation.md) | 인증 심사·신고 |
| 10 | [10-notification-selfie.md](10-notification-selfie.md) | 알림·셀카 평가 요청 |
| 11 | [11-account-completion.md](11-account-completion.md) | 복구·비밀번호·탈퇴 |

## 전달 예시

```text
backend/docs/backend-spec/tasks/04-wallet.md를 읽고 지시된 범위만 구현해줘.
연결된 공통 계약과 도메인 문서도 먼저 읽고, 테스트까지 실행해 완료 조건을 확인해줘.
```

한 작업이 실패한 상태에서 다음 작업으로 넘어가지 않는다. 외부 서비스 자격증명이 없으면 port와 fake test adapter까지 구현하고 운영 adapter는 TODO로 명시한다.

