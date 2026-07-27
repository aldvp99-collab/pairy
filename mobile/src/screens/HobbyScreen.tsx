import React, { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { MainNavigation, MainTab } from '../components/MainNavigation';
import { ScreenHeader, SegmentTabs } from '../components/ScreenHeader';
import { AnimatedHeartButton } from '../components/ui';
import { CreateHobbyPostScreen } from './CreateHobbyPostScreen';
import { HobbyGramDetailScreen } from './HobbyGramDetailScreen';
import { ReportModal } from '../components/ReportModal';
import {
  CommentItem,
  CreateHobbyNoteScreen,
  HobbyNoteDetailScreen,
  HobbyNotePost,
} from './HobbyNoteScreens';
import { ChatBubbleIcon, CloverIcon } from '../../assets/icons';
import { colors } from '../../assets/styles/theme';
import { HOBBY_LABELS } from '../constants/hobbies';
import { styles } from '../../assets/styles/screens/HobbyScreen.styles';

type HobbyMode = 'gram' | 'note';

export interface GramPost {
  id: number;
  avatar: string;
  name: string;
  location: string;
  image: string;
  hobby: string;
  likes: number;
  liked: boolean;
  caption: string;
  comments: CommentItem[];
  time: string;
}

const initialGramPosts: GramPost[] = [
  {
    id: 1,
    avatar: '🐰',
    name: '하루',
    location: '서울 한강공원',
    image:
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85',
    hobby: '러닝',
    likes: 128,
    liked: false,
    caption: '퇴근 후 천천히 5km. 오늘 노을은 오래 기억하고 싶다 🏃',
    comments: [
      { id: 1, avatar: '🦊', name: '소라', text: '노을 색감 미쳤네요!', time: '9분 전' },
      { id: 2, avatar: '🐻', name: '민준', text: '저도 같이 뛰고 싶어요 🏃', time: '3분 전' },
    ],
    time: '12분 전',
  },
  {
    id: 2,
    avatar: '🐻',
    name: '민준',
    location: '서울 성수동',
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=85',
    hobby: '맛집탐방',
    likes: 94,
    liked: false,
    caption: '골목 안에서 발견한 작은 라멘집. 따뜻한 국물이 딱 좋았어요.',
    comments: [
      { id: 1, avatar: '🐱', name: '윤서', text: '위치 좀 알려주세요!', time: '40분 전' },
    ],
    time: '1시간 전',
  },
  {
    id: 3,
    avatar: '🐱',
    name: '윤서',
    location: 'DDP 전시관',
    image:
      'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1200&q=85',
    hobby: '전시',
    likes: 211,
    liked: false,
    caption: '사진보다 실제 색감이 훨씬 좋았던 전시. 같이 볼 사람?',
    comments: [
      { id: 1, avatar: '🐶', name: '소라', text: '저 완전 가고 싶었어요!', time: '2시간 전' },
      { id: 2, avatar: '🦊', name: '도윤', text: '이번 주말 같이 봐요 😊', time: '1시간 전' },
      { id: 3, avatar: '🐻', name: '민준', text: '전시 이름이 뭐예요?', time: '50분 전' },
    ],
    time: '3시간 전',
  },
];

const feedCategories = ['전체', ...HOBBY_LABELS];

const initialNotePosts: HobbyNotePost[] = [
  {
    id: 1,
    avatar: '🐰',
    name: '하루',
    hobby: '러닝',
    title: '오늘 한강 노을이 정말 예뻤어요',
    body: '천천히 5km 달리고 좋아하는 음악까지 들으니 완벽한 저녁!',
    likes: 18,
    liked: false,
    comments: [
      { id: 1, avatar: '🐶', name: '소라', text: '저도 여기 가보고 싶었어요!', time: '5분 전' },
      { id: 2, avatar: '🦊', name: '도윤', text: '다음 취미 모임으로 함께해요 🙌', time: '2분 전' },
    ],
    time: '방금 전',
  },
  {
    id: 2,
    avatar: '🐻',
    name: '민준',
    hobby: '맛집탐방',
    title: '성수동에서 찾은 작은 라멘집',
    body: '웨이팅은 조금 있었지만 국물이 깔끔해서 다음에 또 가고 싶어요.',
    likes: 27,
    liked: false,
    comments: [
      { id: 1, avatar: '🐱', name: '윤서', text: '저도 다음에 같이 가요!', time: '10분 전' },
    ],
    time: '18분 전',
  },
  {
    id: 3,
    avatar: '🐱',
    name: '윤서',
    hobby: '전시',
    title: '주말엔 색감 좋은 전시 어때요?',
    body: '사진보다 실제 작품이 훨씬 좋았어요. 전시 좋아하는 분과 이야기하고 싶어요.',
    likes: 36,
    liked: false,
    comments: [
      { id: 1, avatar: '🐰', name: '하루', text: '저 완전 관심 있어요!', time: '30분 전' },
      { id: 2, avatar: '🐻', name: '민준', text: '어디서 하는 전시인가요?', time: '20분 전' },
    ],
    time: '1시간 전',
  },
];

export function HobbyScreen({
  onNavigate,
  initialCategory,
  onInitialCategoryHandled,
  badges,
}: {
  onNavigate: (tab: MainTab) => void;
  initialCategory?: string | null;
  onInitialCategoryHandled?: () => void;
  badges?: Partial<Record<MainTab, boolean>>;
}) {
  const [mode, setMode] = useState<HobbyMode>('gram');
  const [creatingPost, setCreatingPost] = useState(false);
  const [creatingNote, setCreatingNote] = useState(false);
  const [selectedGramPostId, setSelectedGramPostId] = useState<number | null>(null);
  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(null);
  const [gramPosts, setGramPosts] = useState<GramPost[]>(initialGramPosts);
  const [notePosts, setNotePosts] = useState<HobbyNotePost[]>(initialNotePosts);
  const [gramCategory, setGramCategory] = useState('전체');
  const [noteCategory, setNoteCategory] = useState('전체');
  const [reportTarget, setReportTarget] = useState<string | null>(null);

  useEffect(() => {
    if (!initialCategory) return;
    setMode('gram');
    setGramCategory(initialCategory);
    onInitialCategoryHandled?.();
  }, [initialCategory, onInitialCategoryHandled]);

  const toggleGramLike = (id: number) => {
    setGramPosts(current =>
      current.map(post =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    );
  };

  const addGramComment = (id: number, text: string) => {
    setGramPosts(current =>
      current.map(post =>
        post.id === id
          ? {
              ...post,
              comments: [
                ...post.comments,
                { id: Date.now(), avatar: '🐰', name: '하루', text, time: '방금 전' },
              ],
            }
          : post,
      ),
    );
  };

  const toggleNoteLike = (id: number) => {
    setNotePosts(current =>
      current.map(post =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    );
  };

  const addNoteComment = (id: number, text: string) => {
    setNotePosts(current =>
      current.map(post =>
        post.id === id
          ? {
              ...post,
              comments: [
                ...post.comments,
                { id: Date.now(), avatar: '🐰', name: '하루', text, time: '방금 전' },
              ],
            }
          : post,
      ),
    );
  };

  if (creatingPost) {
    return (
      <CreateHobbyPostScreen
        onBack={() => setCreatingPost(false)}
        onSubmit={({ caption, hobby, image }) => {
          setGramPosts(current => [
            {
              id: Date.now(),
              avatar: '🐰',
              name: '하루',
              location: '나의 아지트',
              image,
              hobby,
              likes: 0,
              liked: false,
              caption,
              comments: [],
              time: '방금 전',
            },
            ...current,
          ]);
          setCreatingPost(false);
        }}
      />
    );
  }
  if (creatingNote) {
    return (
      <CreateHobbyNoteScreen
        onBack={() => setCreatingNote(false)}
        onSubmit={note => {
          setNotePosts(current => [
            {
              ...note,
              id: Date.now(),
              avatar: '🐰',
              name: '하루',
              likes: 0,
              liked: false,
              comments: [],
              time: '방금 전',
            },
            ...current,
          ]);
          setCreatingNote(false);
        }}
      />
    );
  }
  const selectedGramPost = gramPosts.find(post => post.id === selectedGramPostId);
  if (selectedGramPost) {
    return (
      <HobbyGramDetailScreen
        post={selectedGramPost}
        onBack={() => setSelectedGramPostId(null)}
        onToggleLike={() => toggleGramLike(selectedGramPost.id)}
        onAddComment={text => addGramComment(selectedGramPost.id, text)}
      />
    );
  }
  const selectedNote = notePosts.find(post => post.id === selectedNoteId);
  if (selectedNote) {
    return (
      <HobbyNoteDetailScreen
        post={selectedNote}
        onBack={() => setSelectedNoteId(null)}
        onToggleLike={() => toggleNoteLike(selectedNote.id)}
        onAddComment={text => addNoteComment(selectedNote.id, text)}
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
          posts={
            gramCategory === '전체'
              ? gramPosts
              : gramPosts.filter(post => post.hobby === gramCategory)
          }
          category={gramCategory}
          onChangeCategory={setGramCategory}
          onCreatePost={() => setCreatingPost(true)}
          onOpenPost={setSelectedGramPostId}
          onToggleLike={toggleGramLike}
          onReport={name => setReportTarget(`${name}님의 취미그램 게시글`)}
        />
      ) : (
        <HobbyNote
          posts={
            noteCategory === '전체'
              ? notePosts
              : notePosts.filter(post => post.hobby === noteCategory)
          }
          category={noteCategory}
          onChangeCategory={setNoteCategory}
          onOpen={id => setSelectedNoteId(id)}
          onCreate={() => setCreatingNote(true)}
          onToggleLike={toggleNoteLike}
          onReport={name => setReportTarget(`${name}님의 취미노트 게시글`)}
        />
      )}
      <MainNavigation activeTab="hobby" onNavigate={onNavigate} badges={badges} />
      <ReportModal
        visible={reportTarget !== null}
        target={reportTarget ?? '게시글'}
        onClose={() => setReportTarget(null)}
      />
    </View>
  );
}

function CategoryFilterRow({
  value,
  onChange,
  padded,
}: {
  value: string;
  onChange: (value: string) => void;
  padded?: boolean;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[
        styles.categoryRow,
        padded && styles.categoryRowPadded,
      ]}
    >
      {feedCategories.map(item => {
        const active = item === value;
        return (
          <Pressable
            key={item}
            onPress={() => onChange(item)}
            style={[styles.category, active && styles.categoryActive]}
          >
            <Text style={[styles.categoryText, active && styles.categoryTextActive]}>
              {item}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function HobbyGram({
  posts,
  category,
  onChangeCategory,
  onCreatePost,
  onOpenPost,
  onToggleLike,
  onReport,
}: {
  posts: GramPost[];
  category: string;
  onChangeCategory: (value: string) => void;
  onCreatePost: () => void;
  onOpenPost: (id: number) => void;
  onToggleLike: (id: number) => void;
  onReport: (name: string) => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.gramScroll}
      showsVerticalScrollIndicator={false}
    >
      <CategoryFilterRow value={category} onChange={onChangeCategory} padded />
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
        <Pressable
          key={post.id}
          style={styles.gramPost}
          onPress={() => onOpenPost(post.id)}
        >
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
            <Pressable
              onPress={event => {
                event.stopPropagation();
                onReport(post.name);
              }}
              accessibilityLabel={`${post.name}님의 게시글 신고`}
            >
              <Text style={styles.more}>•••</Text>
            </Pressable>
          </View>

          <Image
            source={{ uri: post.image }}
            style={styles.gramImage}
            resizeMode="cover"
          />

          <View style={styles.gramActions}>
            <View style={styles.gramActionsLeft}>
              <AnimatedHeartButton
                liked={post.liked}
                onToggle={() => onToggleLike(post.id)}
              />
              <Pressable
                accessibilityLabel="댓글 달기"
                onPress={() => onOpenPost(post.id)}
              >
                <View style={styles.gramCommentOffset}>
                  <ChatBubbleIcon
                    size={24}
                    color={colors.ink}
                    fillColor="transparent"
                  />
                </View>
              </Pressable>
            </View>
          </View>

          <View style={styles.gramCopy}>
            <Text style={styles.gramLikes}>좋아요 {post.likes}개</Text>
            <Text style={styles.gramCaption}>
              <Text style={styles.gramCaptionName}>{post.name} </Text>
              {post.caption}
            </Text>
            {post.comments.slice(-3).map(comment => (
              <Text key={comment.id} style={styles.gramPreviewComment}>
                <Text style={styles.gramCaptionName}>{comment.name} </Text>
                {comment.text}
              </Text>
            ))}
            <Text style={styles.gramTime}>{post.time}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

function HobbyNote({
  posts,
  category,
  onChangeCategory,
  onOpen,
  onCreate,
  onToggleLike,
  onReport,
}: {
  posts: HobbyNotePost[];
  category: string;
  onChangeCategory: (value: string) => void;
  onOpen: (id: number) => void;
  onCreate: () => void;
  onToggleLike: (id: number) => void;
  onReport: (name: string) => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <CategoryFilterRow value={category} onChange={onChangeCategory} />
      <Pressable style={styles.noteWriteTop} onPress={onCreate}>
        <Text style={styles.noteWriteIcon}>＋</Text>
        <View style={styles.noteWriteCopy}>
          <Text style={styles.noteWriteTitle}>새 취미노트 쓰기</Text>
          <Text style={styles.noteWriteHint}>궁금한 점이나 취미 이야기를 나눠보세요.</Text>
        </View>
        <Text style={styles.noteWriteChevron}>›</Text>
      </Pressable>
      {posts.map(post => (
        <Pressable key={post.id} style={styles.post} onPress={() => onOpen(post.id)}>
          <View style={styles.authorRow}>
            <View style={styles.postAvatar}>
              <Text style={styles.avatarText}>{post.avatar}</Text>
            </View>
            <View style={styles.authorCopy}>
              <Text style={styles.author}>{post.name}</Text>
              <Text style={styles.postHobby}>#{post.hobby} · {post.time}</Text>
            </View>
            <Pressable
              onPress={event => {
                event.stopPropagation();
                onReport(post.name);
              }}
              accessibilityLabel={`${post.name}님의 게시글 신고`}
            >
              <Text style={styles.more}>•••</Text>
            </Pressable>
          </View>
          <Text style={styles.postTitle}>{post.title}</Text>
          <Text style={styles.postBody}>{post.body}</Text>
          <View style={styles.noteReactions}>
            <View style={styles.noteReaction}>
              <AnimatedHeartButton
                liked={post.liked}
                onToggle={() => onToggleLike(post.id)}
                size={21}
                color={colors.coral}
              />
              <Text style={styles.noteReactionCount}>{post.likes}</Text>
            </View>
            <Pressable
              style={styles.noteReaction}
              accessibilityLabel="댓글"
              onPress={() => onOpen(post.id)}
            >
              <ChatBubbleIcon
                size={20}
                color={colors.coral}
                fillColor="transparent"
              />
              <Text style={styles.noteReactionCount}>{post.comments.length}</Text>
            </Pressable>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}
