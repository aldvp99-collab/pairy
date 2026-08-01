# 작업 03 — 프로필, 설정, 차단

## 먼저 읽을 문서와 선행 조건

- `../shared/implementation-contract.md`, `../04-member-profile.md`
- 작업 00~02가 완료되어 있어야 한다.

## 구현 범위와 모델

`profile`, `profile_photo`, `hobby`, `member_hobby`, `member_mood`, `member_setting`, `member_block` migration과 Entity를 만든다.
온보딩 입력은 nickname, gender, birthDate, region, occupation, height, drinking, mbti, education, schoolName, hobbies, moods다.

## API

- `PUT /me/profile/onboarding`, `GET/PATCH /me/profile`
- `POST /me/profile/photos/presign`, `POST /me/profile/photos`
- `PATCH /me/profile/photos/order`, `DELETE /me/profile/photos/{id}`
- `GET /profiles/{memberId}`, `GET/PATCH /me/settings`
- `GET /me/blocks`, `POST/DELETE /me/blocks/{targetId}`

## Application Service

```java
MyProfileView completeOnboarding(MemberId id, CompleteOnboardingCommand command);
MyProfileView updateProfile(MemberId id, UpdateProfileCommand command);
PublicProfileView getPublicProfile(MemberId viewer, MemberId target);
ProfilePhotoView registerProfilePhoto(MemberId id, RegisterPhotoCommand command);
void reorderProfilePhotos(MemberId id, ReorderPhotosCommand command);
MemberSettingsView updateSettings(MemberId id, UpdateSettingsCommand command);
void block(MemberId id, MemberId target); void unblock(MemberId id, MemberId target);
```

## 규칙과 오류

- 닉네임 정규화 unique, 사진 최대 5장, bio 150자, tagline 40자다.
- 온보딩 완료 후 member 상태도 한 트랜잭션에서 갱신한다.
- 자기 차단 400, 중복 차단은 멱등 성공, 없는 사진/회원은 404다.
- 공개 조회는 차단·탈퇴·정지·visibility를 반영하고 birthDate를 노출하지 않는다.
- ObjectStorage port와 test fake를 만들고 object 소유권을 검증한다.

## 필수 테스트와 완료 조건

- 온보딩 validation/중복 nickname/상태 변경 rollback
- 사진 한도·정렬·대표 삭제, 타인 사진 삭제 403
- 공개 필드, 설정 부분 수정, 양방향 차단 필터
- migration/OpenAPI/전체 테스트 통과

