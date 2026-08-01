# 07. 채팅과 보이스톡

## 모델

- `ChatRoom`: type, name, topic, capacity, status, createdBy
- `ChatParticipant`: roomId, memberId, role, joinedAt, leftAt, lastReadMessageId
- `ChatMessage`: roomId, senderId, type, content, mediaKey, callDuration, createdAt
- `DirectChatPair`: 정렬된 두 memberId와 roomId; 1:1 방 중복 방지

## REST API

| Method | Path | 설명 |
|---|---|---|
| GET | `/chat/rooms?type=` | 내 방 목록 |
| POST | `/chat/direct-rooms` | 1:1 방 개설 |
| POST | `/chat/group-rooms` | 그룹방 생성 |
| GET | `/chat/group-rooms/discover` | 참가 가능한 방 |
| POST | `/chat/group-rooms/{id}/join` | 참가와 입장비 차감 |
| DELETE | `/chat/rooms/{id}/participants/me` | 퇴장 |
| GET/POST | `/chat/rooms/{id}/messages` | 메시지 조회/전송 |
| PUT | `/chat/rooms/{id}/read` | 마지막 읽음 갱신 |

## Application Service

```java
ChatRoomView openDirectRoom(MemberId id, OpenDirectRoomCommand command, IdempotencyKey key);
ChatRoomView createGroupRoom(MemberId id, CreateGroupRoomCommand command);
ChatRoomView joinGroupRoom(MemberId id, ChatRoomId roomId, IdempotencyKey key);
void leaveRoom(MemberId id, ChatRoomId roomId);
SliceResult<ChatRoomSummaryView> getMyRooms(MemberId id, ChatRoomType type, CursorPage page);
SliceResult<MessageView> getMessages(MemberId id, ChatRoomId roomId, MessageCursor cursor);
MessageView sendMessage(MemberId id, ChatRoomId roomId, SendMessageCommand command);
void markRead(MemberId id, ChatRoomId roomId, MessageId lastReadId);
```

## 실시간 계약

- 연결 `/ws`, 구독 `/topic/chat/rooms/{roomId}`
- 발행 `/app/chat/rooms/{roomId}/messages`
- 개인 이벤트 `/user/queue/events`
- `clientMessageId`로 중복 메시지를 방지하고 REST로 누락분을 복구한다.

## 보이스톡 API

| Method | Path | Service method |
|---|---|---|
| POST | `/calls/matches` | `requestQuickMatch` |
| POST | `/calls` | `startCall` |
| POST | `/calls/{id}/extend` | `extendCall` |
| POST | `/calls/{id}/end` | `endCall` |

백엔드는 미디어가 아니라 세션 권한, provider token, 시간과 과금을 관리한다.
모든 메시지/통화 작업은 활성 참여자를 검사한다. 그룹 정원은 row lock 또는 원자적 update로 지킨다.

