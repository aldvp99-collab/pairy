import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { ScreenHeader, SegmentTabs } from '../components/ScreenHeader';
import { CreateHobbyPostScreen } from './CreateHobbyPostScreen';
import {
  ChatBubbleIcon,
  CloverIcon,
  HeartIcon,
  ShareIcon,
} from '../../assets/icons';
import { colors } from '../../assets/styles/theme';
import { styles } from '../../assets/styles/screens/HobbyScreen.styles';

type HobbyMode = 'gram' | 'note';

const initialGramPosts = [
  {
    avatar: '🐰',
    name: '하루',
    location: '서울 한강공원',
    image:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85',
    hobby: '러닝',
    likes: 128,
    caption: '퇴근 후 천천히 5km. 오늘 노을은 오래 기억하고 싶다 🏃',
    comments: 14,
    time: '12분 전',
  },
  {
    avatar: '🐻',
    name: '민준',
    location: '서울 성수동',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=85',
    hobby: '맛집탐방',
    likes: 94,
    caption: '골목 안에서 발견한 작은 라멘집. 따뜻한 국물이 딱 좋았어요.',
    comments: 8,
    time: '1시간 전',
  },
  {
    avatar: '🐱',
    name: '윤서',
    location: 'DDP 전시관',
    image:
      'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1200&q=85',
    hobby: '전시',
    likes: 211,
    caption: '사진보다 실제 색감이 훨씬 좋았던 전시. 같이 볼 사람?',
    comments: 23,
    time: '3시간 전',
  },
];

const hobbyNoteCategories = [
  '전체',
  '애니메이션',
  '게임',
  '야구',
  '축구',
  '볼링',
  '배드민턴',
  '러닝',
  '등산',
  '음주가무',
  '맛집탐방',
  '애견',
  '바이크',
];

type GramPost = (typeof initialGramPosts)[number];

const posts = [
  {
    avatar: '🐰',
    name: '하루',
    hobby: '러닝',
    title: '오늘 한강 노을이 정말 예뻤어요',
    body: '천천히 5km 달리고 좋아하는 음악까지 들으니 완벽한 저녁!',
    reactions: '♡ 18   ◌ 4',
  },
  {
    avatar: '🐻',
    name: '민준',
    hobby: '맛집탐방',
    title: '성수동에서 찾은 작은 라멘집',
    body: '웨이팅은 조금 있었지만 국물이 깔끔해서 다음에 또 가고 싶어요.',
    reactions: '♡ 27   ◌ 9',
  },
  {
    avatar: '🐱',
    name: '윤서',
    hobby: '전시',
    title: '주말엔 색감 좋은 전시 어때요?',
    body: '사진보다 실제 작품이 훨씬 좋았어요. 전시 좋아하는 분과 이야기하고 싶어요.',
    reactions: '♡ 36   ◌ 12',
  },
];

export function HobbyScreen({
  onNavigate,
}: {
  onNavigate: (tab: MainTab) => void;
}) {
  const [mode, setMode] = useState<HobbyMode>('gram');
  const [creatingPost, setCreatingPost] = useState(false);
  const [gramPosts, setGramPosts] = useState<GramPost[]>(initialGramPosts);

  if (creatingPost) {
    return (
      <CreateHobbyPostScreen
        onBack={() => setCreatingPost(false)}
        onSubmit={({ caption, hobby }) => {
          setGramPosts(current => [
            {
              avatar: '🐰',
              name: '하루',
              location: '나의 아지트',
              image:
                'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
              hobby,
              likes: 0,
              caption,
              comments: 0,
              time: '방금 전',
            },
            ...current,
          ]);
          setCreatingPost(false);
        }}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader
        eyebrow="HOBBY FEED"
        title="취미"
        description="좋아하는 순간을 나누고 취향이 닮은 사람을 발견해요."
        icon={<CloverIcon size={32} color={colors.mintDark} />}
      />
      <SegmentTabs
        value={mode}
        onChange={setMode}
        options={[
          { value: 'gram', label: '취미그램' },
          { value: 'note', label: '취미노트' },
        ]}
      />

      {mode === 'gram' ? (
        <HobbyGram
          posts={gramPosts}
          onCreatePost={() => setCreatingPost(true)}
        />
      ) : (
        <HobbyNote />
      )}
      <MainNavigation activeTab="hobby" onNavigate={onNavigate} />
    </View>
  );
}

function HobbyGram({
  posts,
  onCreatePost,
}: {
  posts: GramPost[];
  onCreatePost: () => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.gramScroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.createPost}>
        <View style={styles.createPostAvatar}>
          <Text style={styles.createPostAvatarEmoji}>🐰</Text>
        </View>
        <View style={styles.createPostCopy}>
          <Text style={styles.createPostTitle}>오늘의 취미를 공유해보세요</Text>
          <Text style={styles.createPostHint}>사진과 짧은 이야기를 남겨주세요.</Text>
        </View>
        <Pressable
          style={styles.createPostButton}
          onPress={onCreatePost}
          accessibilityRole="button"
          accessibilityLabel="새 취미그램 게시글 등록"
        >
          <Text style={styles.createPostButtonIcon}>＋</Text>
          <Text style={styles.createPostButtonText}>게시글</Text>
        </Pressable>
      </View>

      {posts.map(post => (
        <View key={`${post.name}-${post.time}`} style={styles.gramPost}>
          <View style={styles.gramAuthorRow}>
            <View style={styles.gramAvatar}>
              <Text style={styles.gramAvatarEmoji}>{post.avatar}</Text>
            </View>
            <View style={styles.gramAuthorCopy}>
              <Text style={styles.gramAuthor}>{post.name}</Text>
              <Text style={styles.gramLocation}>
                {post.location} · #{post.hobby}
              </Text>
            </View>
            <Text style={styles.more}>•••</Text>
          </View>

          <Image
            source={{ uri: post.image }}
            style={styles.gramImage}
            resizeMode="cover"
          />

          <View style={styles.gramActions}>
            <View style={styles.gramActionsLeft}>
              <Pressable accessibilityLabel="좋아요">
                <HeartIcon size={24} />
              </Pressable>
              <Pressable accessibilityLabel="댓글 달기">
                <View style={styles.gramCommentOffset}>
                  <ChatBubbleIcon
                    size={24}
                    color={colors.ink}
                    fillColor="transparent"
                  />
                </View>
              </Pressable>
              <Pressable accessibilityLabel="게시글 공유하기">
                <ShareIcon size={18} />
              </Pressable>
            </View>
          </View>

          <View style={styles.gramCopy}>
            <Text style={styles.gramLikes}>좋아요 {post.likes}개</Text>
            <Text style={styles.gramCaption}>
              <Text style={styles.gramCaptionName}>{post.name} </Text>
              {post.caption}
            </Text>
            <Text style={styles.gramComments}>
              댓글 {post.comments}개 모두 보기
            </Text>
            <Text style={styles.gramTime}>{post.time}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

function HobbyNote() {
  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryRow}
      >
        {hobbyNoteCategories.map((item, index) => (
          <View
            key={item}
            style={[styles.category, index === 0 && styles.categoryActive]}
          >
            <Text
              style={[
                styles.categoryText,
                index === 0 && styles.categoryTextActive,
              ]}
            >
              {item}
            </Text>
          </View>
        ))}
      </ScrollView>
      {posts.map(post => (
        <View key={post.title} style={styles.post}>
          <View style={styles.authorRow}>
            <View style={styles.postAvatar}>
              <Text style={styles.avatarText}>{post.avatar}</Text>
            </View>
            <View style={styles.authorCopy}>
              <Text style={styles.author}>{post.name}</Text>
              <Text style={styles.postHobby}>#{post.hobby} · 방금 전</Text>
            </View>
            <Text style={styles.more}>•••</Text>
          </View>
          <Text style={styles.postTitle}>{post.title}</Text>
          <Text style={styles.postBody}>{post.body}</Text>
          <View style={styles.noteReactions}>
            <Pressable style={styles.noteReaction} accessibilityLabel="좋아요">
              <HeartIcon size={21} color={colors.coral} />
              <Text style={styles.noteReactionCount}>
                {post.reactions.match(/♡ (\d+)/)?.[1] ?? '0'}
              </Text>
            </Pressable>
            <Pressable style={styles.noteReaction} accessibilityLabel="댓글">
              <ChatBubbleIcon
                size={20}
                color={colors.coral}
                fillColor="transparent"
              />
              <Text style={styles.noteReactionCount}>
                {post.reactions.match(/◌ (\d+)/)?.[1] ?? '0'}
              </Text>
            </Pressable>
          </View>
        </View>
      ))}
      <Pressable style={styles.writeButton}>
        <Text style={styles.writeText}>＋ 취미노트 쓰기</Text>
      </Pressable>
    </ScrollView>
  );
}
