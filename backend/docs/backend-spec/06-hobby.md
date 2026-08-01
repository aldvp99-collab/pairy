# 06. 취미그램과 취미노트

## 모델

- `HobbyPost`: author, type(`GRAM`, `NOTE`), category, title, content, status, likeCount, commentCount
- `HobbyPostMedia`: postId, objectKey, displayOrder
- `HobbyComment`: postId, authorId, content, status
- `HobbyPostLike`: postId, memberId

그램은 이미지와 300자 이하 caption, 노트는 제목과 본문이 필요하다.

## API

| Method | Path | 설명 |
|---|---|---|
| GET | `/hobby-posts?type=&category=` | 피드 |
| POST | `/hobby-posts` | 그램/노트 작성 |
| GET | `/hobby-posts/{postId}` | 상세 |
| PATCH | `/hobby-posts/{postId}` | 본인 글 수정 |
| DELETE | `/hobby-posts/{postId}` | 본인 글 삭제 |
| PUT | `/hobby-posts/{postId}/like` | 좋아요 설정 |
| DELETE | `/hobby-posts/{postId}/like` | 좋아요 해제 |
| GET/POST | `/hobby-posts/{postId}/comments` | 댓글 조회/작성 |
| DELETE | `/hobby-posts/{postId}/comments/{commentId}` | 댓글 삭제 |

## Application Service

```java
HobbyPostView createPost(MemberId authorId, CreateHobbyPostCommand command);
HobbyPostView getPost(MemberId viewerId, HobbyPostId postId);
SliceResult<HobbyPostCardView> getFeed(MemberId viewerId, HobbyFeedQuery query);
HobbyPostView updatePost(MemberId id, HobbyPostId postId, UpdateHobbyPostCommand command);
void deletePost(MemberId id, HobbyPostId postId);
LikeState likePost(MemberId id, HobbyPostId postId);
LikeState unlikePost(MemberId id, HobbyPostId postId);
CommentView addComment(MemberId id, HobbyPostId postId, AddCommentCommand command);
void deleteComment(MemberId id, HobbyPostId postId, CommentId commentId);
SliceResult<CommentView> getComments(MemberId id, HobbyPostId postId, CursorPage page);
```

## 규칙

- 게시글·댓글은 신고 증거 보존을 위해 soft delete한다.
- 차단 사용자와 숨김·심사 중 콘텐츠는 일반 피드에서 제외한다.
- `(postId, memberId)` 좋아요 unique constraint를 둔다.
- PUT/DELETE 좋아요는 재호출해도 같은 최종 상태를 반환한다.
- 최초 상태 변경일 때만 cached count를 증감한다.

