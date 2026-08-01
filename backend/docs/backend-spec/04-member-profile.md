# 04. 회원 프로필, 설정, 차단

## 모델

- `Profile`: nickname, gender, birthDate, region, occupation, height, drinking, mbti, education, bio, tagline
- `ProfilePhoto`: objectKey, displayOrder, moderationStatus
- `MemberHobby`, `MemberMood`
- `MemberSetting`: push, marketing, profile visibility, analytics, personalized recommendation
- `MemberBlock`: blockerId, blockedId, createdAt

타인에게는 생년월일 대신 서버가 계산한 나이만 반환한다.

## API

| Method | Path | 설명 |
|---|---|---|
| PUT | `/me/profile/onboarding` | 4단계 온보딩 완료 |
| GET | `/me/profile` | 내 전체 프로필 |
| PATCH | `/me/profile` | 프로필 부분 수정 |
| POST | `/me/profile/photos/presign` | 사진 업로드 URL |
| POST | `/me/profile/photos` | 업로드 사진 등록 |
| PATCH | `/me/profile/photos/order` | 순서·대표 사진 변경 |
| DELETE | `/me/profile/photos/{photoId}` | 사진 삭제 |
| GET | `/profiles/{memberId}` | 공개 프로필 조회 |
| GET/PATCH | `/me/settings` | 설정 조회/수정 |
| GET | `/me/blocks` | 차단 목록 |
| POST/DELETE | `/me/blocks/{targetId}` | 차단/해제 |

## Application Service

```java
MyProfileView completeOnboarding(MemberId id, CompleteOnboardingCommand command);
MyProfileView getMyProfile(MemberId id);
MyProfileView updateProfile(MemberId id, UpdateProfileCommand command);
PresignedUpload issueProfilePhotoUpload(MemberId id, FileMetadata metadata);
ProfilePhotoView registerProfilePhoto(MemberId id, RegisterPhotoCommand command);
void reorderProfilePhotos(MemberId id, ReorderPhotosCommand command);
void deleteProfilePhoto(MemberId id, ProfilePhotoId photoId);
PublicProfileView getPublicProfile(MemberId viewerId, MemberId targetId);
MemberSettingsView getSettings(MemberId id);
MemberSettingsView updateSettings(MemberId id, UpdateSettingsCommand command);
void block(MemberId id, MemberId targetId);
void unblock(MemberId id, MemberId targetId);
SliceResult<BlockedMemberView> getBlockedMembers(MemberId id, CursorPage page);
```

## 규칙

- 닉네임은 정규화 후 unique와 금칙어를 검사한다.
- 사진은 최대 5장이다. 대표 사진 삭제 시 다음 사진을 대표로 만든다.
- 자기소개 150자, 한마디 40자를 서버에서도 검증한다.
- 공개 조회 전에 차단, 탈퇴/정지, 공개 범위, 유료 열람을 검사한다.
- 차단 즉시 양방향 추천·호감·피드·신규 채팅 노출을 중단한다.

