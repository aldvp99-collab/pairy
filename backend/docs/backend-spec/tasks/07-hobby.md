# 작업 07 — 취미그램·취미노트

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../06-hobby.md`
- 작업 00~04가 완료되어 있어야 한다.

## 모델

`hobby_post`, `hobby_post_media`, `hobby_comment`, `hobby_post_like`를 migration한다.
Post type은 `GRAM/NOTE`, 상태는 `ACTIVE/DELETED/HIDDEN`이다.

## API

- `GET/POST /hobby-posts`, `GET/PATCH/DELETE /hobby-posts/{id}`
- `PUT/DELETE /hobby-posts/{id}/like`
- `GET/POST /hobby-posts/{id}/comments`
- `DELETE /hobby-posts/{id}/comments/{commentId}`

## Application Service

```java
HobbyPostView createPost(MemberId id, CreateHobbyPostCommand command);
SliceResult<HobbyPostCardView> getFeed(MemberId viewer, HobbyFeedQuery query);
HobbyPostView updatePost(MemberId id, HobbyPostId postId, UpdateHobbyPostCommand command);
void deletePost(MemberId id, HobbyPostId postId);
LikeState setLike(MemberId id, HobbyPostId postId, boolean liked);
CommentView addComment(MemberId id, HobbyPostId postId, AddCommentCommand command);
void deleteComment(MemberId id, HobbyPostId postId, CommentId commentId);
```

## 규칙과 오류

- GRAM은 등록된 이미지 1장 이상과 caption 300자 이하가 필요하다.
- NOTE는 title/content가 필요하다. category는 활성 hobby code여야 한다.
- 작성자만 수정·삭제하며 삭제는 soft delete다.
- 차단 사용자와 HIDDEN/DELETED 콘텐츠는 피드에서 제외한다.
- 좋아요는 `(post, member)` unique와 멱등 PUT/DELETE를 사용한다.
- count는 최초 변경 때만 증감하며 음수가 될 수 없다.

## 필수 테스트와 완료 조건

- 두 post 유형 validation, CRUD 권한, soft delete
- category/cursor 필터, 차단 필터
- 좋아요 재시도·동시 요청 count 정합성
- 댓글 작성/삭제 권한과 삭제 글 접근 제한
- migration/OpenAPI/전체 테스트 통과

