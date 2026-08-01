# 작업 08 — 채팅방과 메시지

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../07-chat-call.md`
- 작업 00~06과 Wallet이 완료되어 있어야 한다.

## 모델

`chat_room`, `chat_participant`, `chat_message`, `direct_chat_pair`, `deposit` 연결 migration을 만든다.
메시지 type은 `TEXT/IMAGE/VIDEO/CALL_LOG`다.

## REST API

- `GET /chat/rooms`, `POST /chat/direct-rooms`, `POST /chat/group-rooms`
- `GET /chat/group-rooms/discover`, `POST /chat/group-rooms/{id}/join`
- `DELETE /chat/rooms/{id}/participants/me`
- `GET/POST /chat/rooms/{id}/messages`, `PUT /chat/rooms/{id}/read`

## Application Service

```java
ChatRoomView openDirectRoom(MemberId id, OpenDirectRoomCommand command, IdempotencyKey key);
ChatRoomView createGroupRoom(MemberId id, CreateGroupRoomCommand command);
ChatRoomView joinGroupRoom(MemberId id, ChatRoomId roomId, IdempotencyKey key);
void leaveRoom(MemberId id, ChatRoomId roomId);
SliceResult<ChatRoomSummaryView> getMyRooms(MemberId id, ChatRoomType type, CursorPage page);
MessageView sendMessage(MemberId id, ChatRoomId roomId, SendMessageCommand command);
void markRead(MemberId id, ChatRoomId roomId, MessageId lastReadId);
```

## 규칙과 오류

- 수락된 호감 관계만 direct room을 열며 기존 방은 재사용한다.
- 개설 비용 25 중 5를 locked deposit으로 옮기는 작업과 방 생성을 원자 처리한다.
- 그룹 참가비는 서버가 정하고 정원은 DB lock으로 지킨다.
- 활성 참여자만 조회·전송·읽음 처리를 할 수 있다.
- clientMessageId를 참여자별 unique로 두어 중복 전송을 막는다.
- 방 없음 404, 비참여 `CHAT_ACCESS_DENIED` 403, 정원 초과 `CHAT_ROOM_FULL` 409다.

## 실시간·테스트·완료

REST를 먼저 완성한 뒤 `/ws` 인증, room 구독, 개인 이벤트를 추가한다.
방 중복 개설, 비용 rollback, 마지막 자리 동시 참가, 메시지 멱등, unread를 테스트한다.
migration/OpenAPI/WebSocket 계약과 전체 테스트가 통과해야 한다.

