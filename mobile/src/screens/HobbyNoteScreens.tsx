import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ChatBubbleIcon } from '../../assets/icons';
import { colors } from '../../assets/styles/theme';
import { styles } from '../../assets/styles/screens/HobbyNoteScreens.styles';
import { HOBBY_LABELS } from '../constants/hobbies';
import { AnimatedHeartButton, Field, PrimaryButton } from '../components/ui';
import { BackHeader } from '../components/ScreenHeader';
import { ProfileModal } from './ProfileModal';
import { ReportModal } from '../components/ReportModal';

export interface CommentItem {
  id: number;
  avatar: string;
  name: string;
  text: string;
  time: string;
}

export interface HobbyNotePost {
  id: number;
  avatar: string;
  name: string;
  hobby: string;
  title: string;
  body: string;
  likes: number;
  liked: boolean;
  comments: CommentItem[];
  time: string;
}

export function HobbyNoteDetailScreen({
  post,
  onBack,
  onToggleLike,
  onAddComment,
}: {
  post: HobbyNotePost;
  onBack: () => void;
  onToggleLike: () => void;
  onAddComment: (text: string) => void;
}) {
  const [comment, setComment] = useState('');
  const commentScrollRef = useRef<ScrollView>(null);
  const scrollOffset = useRef(0);
  const scrollViewportHeight = useRef(0);
  const lastCommentBottom = useRef(0);
  const ensureAfterSubmit = useRef(false);

  const ensureLatestCommentVisible = () => {
    setTimeout(() => {
      const visibleBottom = scrollOffset.current + scrollViewportHeight.current;
      const requiredBottom = lastCommentBottom.current + 12;
      if (requiredBottom > visibleBottom) {
        commentScrollRef.current?.scrollTo({
          y: scrollOffset.current + requiredBottom - visibleBottom,
          animated: true,
        });
      }
    }, 80);
  };
  const [profileOpen, setProfileOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const submitComment = () => {
    const text = comment.trim();
    if (!text) return;
    ensureAfterSubmit.current = true;
    onAddComment(text);
    setComment('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <BackHeader title="취미노트" onBack={onBack} size="large" />
      <ScrollView
        ref={commentScrollRef}
        contentContainerStyle={styles.detailScroll}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        onLayout={event => {
          scrollViewportHeight.current = event.nativeEvent.layout.height;
        }}
        onScroll={event => {
          scrollOffset.current = event.nativeEvent.contentOffset.y;
        }}
        scrollEventThrottle={16}
      >
        <Pressable
          style={styles.authorRow}
          onPress={() => setProfileOpen(true)}
          accessibilityLabel={`${post.name} 프로필 보기`}
        >
          <View style={styles.avatar}><Text style={styles.avatarEmoji}>{post.avatar}</Text></View>
          <View style={styles.authorCopy}>
            <Text style={styles.authorName}>{post.name}</Text>
            <Text style={styles.meta}>#{post.hobby} · {post.time}</Text>
          </View>
          <Pressable
            onPress={event => {
              event.stopPropagation();
              setReportOpen(true);
            }}
            accessibilityLabel="게시글 신고"
          >
            <Text>•••</Text>
          </Pressable>
        </Pressable>
        <Text style={styles.detailTitle}>{post.title}</Text>
        <Text style={styles.detailBody}>{post.body}</Text>
        <View style={styles.reactions}>
          <View style={styles.reaction}>
            <AnimatedHeartButton
              liked={post.liked}
              onToggle={onToggleLike}
              size={21}
              color={colors.coral}
            />
            <Text style={styles.reactionText}>{post.likes}</Text>
          </View>
          <View style={styles.reaction}>
            <ChatBubbleIcon size={20} color={colors.coral} fillColor="transparent" />
            <Text style={styles.reactionText}>{post.comments.length}</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <Text
          style={styles.commentHeading}
          onLayout={event => {
            if (post.comments.length === 0) {
              const { y, height } = event.nativeEvent.layout;
              lastCommentBottom.current = y + height;
            }
          }}
        >
          댓글 {post.comments.length}
        </Text>
        {post.comments.map((item, index) => (
          <View
            key={item.id}
            style={styles.commentRow}
            onLayout={
              index === post.comments.length - 1
                ? event => {
                    const { y, height } = event.nativeEvent.layout;
                    lastCommentBottom.current = y + height;
                    if (ensureAfterSubmit.current) {
                      ensureAfterSubmit.current = false;
                      ensureLatestCommentVisible();
                    }
                  }
                : undefined
            }
          >
            <View style={styles.commentAvatar}>
              <Text style={styles.commentAvatarEmoji}>{item.avatar}</Text>
            </View>
            <View style={styles.commentCopy}>
              <View style={styles.commentNameRow}>
                <Text style={styles.commentName}>{item.name}</Text>
                <Text style={styles.commentTime}>{item.time}</Text>
              </View>
              <Text style={styles.commentText}>{item.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.commentComposer}>
        <TextInput
          value={comment}
          onChangeText={setComment}
          onFocus={ensureLatestCommentVisible}
          placeholder="따뜻한 댓글을 남겨주세요"
          placeholderTextColor={colors.muted}
          style={styles.commentInput}
          onSubmitEditing={submitComment}
        />
        <Pressable
          onPress={submitComment}
          disabled={!comment.trim()}
          style={[styles.commentSend, !comment.trim() && styles.commentSendDisabled]}
        >
          <Text style={styles.commentSendText}>↑</Text>
        </Pressable>
      </View>

      <ProfileModal
        visible={profileOpen}
        onClose={() => setProfileOpen(false)}
        person={{
          name: post.name,
          emoji: post.avatar,
          meta: `#${post.hobby} · ${post.time}`,
          bio: post.body,
          tagsLabel: `${post.name}님의 취미`,
          tags: [post.hobby],
          quote: '취미 이야기로 편하게 대화해봐요!',
        }}
      />
      <ReportModal
        visible={reportOpen}
        target={`${post.name}님의 취미노트 게시글`}
        onClose={() => setReportOpen(false)}
      />
    </KeyboardAvoidingView>
  );
}

export function CreateHobbyNoteScreen({
  onBack,
  onSubmit,
}: {
  onBack: () => void;
  onSubmit: (post: Pick<HobbyNotePost, 'title' | 'body' | 'hobby'>) => void;
}) {
  const [hobby, setHobby] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const valid = !!hobby && title.trim().length >= 2 && body.trim().length >= 5;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <BackHeader title="취미노트 쓰기" onBack={onBack} size="large" />
      <ScrollView
        contentContainerStyle={styles.createScroll}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <Text style={styles.createEyebrow}>NEW HOBBY NOTE</Text>
        <Text style={styles.createTitle}>취미 이야기를{'\n'}들려주세요</Text>
        <Text style={styles.fieldLabel}>카테고리</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.categories}>
            {HOBBY_LABELS.map(item => (
              <Pressable
                key={item}
                onPress={() => setHobby(item)}
                style={[styles.category, hobby === item && styles.categoryActive]}
              >
                <Text style={[styles.categoryText, hobby === item && styles.categoryTextActive]}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
        <Field
          label="제목"
          placeholder="어떤 이야기인가요?"
          value={title}
          onChangeText={setTitle}
          maxLength={40}
        />
        <Text style={styles.fieldLabel}>내용</Text>
        <TextInput
          value={body}
          onChangeText={setBody}
          placeholder="취미를 즐긴 순간이나 함께 나누고 싶은 이야기를 적어주세요."
          placeholderTextColor={colors.muted}
          multiline
          textAlignVertical="top"
          style={styles.bodyInput}
          maxLength={1000}
        />
      </ScrollView>
      <View style={styles.createSticky}>
        <PrimaryButton
          label="취미노트 등록하기"
          disabled={!valid}
          onPress={() => onSubmit({ title: title.trim(), body: body.trim(), hobby })}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
