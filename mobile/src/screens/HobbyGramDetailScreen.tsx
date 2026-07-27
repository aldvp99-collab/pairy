import React, { useRef, useState } from 'react';
import {
  Image,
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
import { BackHeader } from '../components/ScreenHeader';
import { AnimatedHeartButton } from '../components/ui';
import { GramPost } from './HobbyScreen';
import { ProfileModal } from './ProfileModal';
import { ReportModal } from '../components/ReportModal';

export function HobbyGramDetailScreen({
  post,
  onBack,
  onToggleLike,
  onAddComment,
}: {
  post: GramPost;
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
      <BackHeader title="취미그램" onBack={onBack} size="large" />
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
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>{post.avatar}</Text>
          </View>
          <View style={styles.authorCopy}>
            <Text style={styles.authorName}>{post.name}</Text>
            <Text style={styles.meta}>
              {post.location} · #{post.hobby}
            </Text>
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
        <Image
          source={{ uri: post.image }}
          style={styles.gramDetailImage}
          resizeMode="cover"
        />
        <Text style={styles.detailBody}>{post.caption}</Text>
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
          meta: `${post.location} · #${post.hobby}`,
          bio: post.caption,
          tagsLabel: `${post.name}님의 취미`,
          tags: [post.hobby],
          quote: '취미 이야기로 편하게 대화해봐요!',
        }}
      />
      <ReportModal
        visible={reportOpen}
        target={`${post.name}님의 취미그램 게시글`}
        onClose={() => setReportOpen(false)}
      />
    </KeyboardAvoidingView>
  );
}
