/* eslint-disable @typescript-eslint/no-unused-vars */

import React, {FC, useEffect, useMemo, useRef, useState} from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Alert,
  Pressable,
  TextInput,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import {
  PodcastDiscussionProp,
  User,
  Comment,
} from '../../schemas/type';
import {PRIMARY_COLOR} from '../../lib/ui/Theme';
//import io from 'socket.io-client';
import {
  useAppDispatch,
  useAppSelector,
} from '../../store/hooks';
import Loader from '../../components/common/Loader';
import CommentItem from '../../components/article/CommentItem';
import {useSocket} from '../../contexts/SocketContext';
import {useArticleRoom} from '../../hooks/article/useArticleRoom';
import {
  useMentions,
  replaceTriggerValues,
  TriggersConfig,
  PatternsConfig,
  SuggestionsProvidedProps,
  parseValue,
} from 'react-native-controlled-mentions';
import {
  GET_IMAGE,
  GET_STORAGE_DATA,
} from '../../lib/api/APIUtils';
import {
  H3,
  Paragraph,
  YStack,
  Text,
  View,
  Image,
} from 'tamagui';
import {SafeAreaView} from 'react-native-safe-area-context';
import {wp} from '../../lib/ui/Metric';
import {KeyboardAwareScrollView} from 'react-native-keyboard-controller';
import {useGetSinglePodcastDetails} from '../../hooks/podcast/useGetSinglePodcastDetails';

const MAX_COMMENT_LENGTH = 500;

const PodcastDiscussion = ({
  navigation,
  route,
}: PodcastDiscussionProp) => {
  const socket = useSocket();
  const dispatch = useAppDispatch();
  const {podcastId, mentionedUsers = []} = route.params || {};

  // Auto-join podcast room
  const inputRef = useRef<TextInput>(null);
  useArticleRoom(null, podcastId);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const flatListRef = useRef<FlatList<Comment>>(null);
  const {user_id, user_token} = useAppSelector(
    (state: any) => state.user,
  );
  const [selectedCommentId, setSelectedCommentId] =
    useState<string>('');
  const [editMode, setEditMode] = useState<boolean>(false);
  const [editCommentId, setEditCommentId] = useState<string | null>(
    null,
  );
  const [commentLoading, setCommentLoading] =
    useState<boolean>(false);
  const [fetchingComments, setFetchingComments] =
    useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] =
    useState<boolean>(false);
  const [commentLikeLoading, setCommentLikeLoading] =
    useState<boolean>(false);
  const [mentions, setMentions] = useState<User[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFetchingComments(false);
      setCommentLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const {data: podcast, refetch} =
    useGetSinglePodcastDetails(podcastId);

  const triggersConfig: TriggersConfig<'mention' | 'hashtag'> = {
    mention: {
      trigger: '@',
      textStyle: {fontWeight: 'bold', color: 'blue'},
    },
    hashtag: {
      trigger: '#',
      allowedSpacesCount: 0,
      textStyle: {fontWeight: 'bold', color: 'grey'},
    },
  };

  const patternsConfig: PatternsConfig = {
    url: {
      pattern:
        /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/gi,
      textStyle: {color: 'blue'},
    },
  };

  // useMentions hook for v3
  const {textInputProps, triggers} = useMentions({
    value: newComment,
    onChange: setNewComment,
    triggersConfig,
    patternsConfig,
  });

  const Suggestions: FC<
    SuggestionsProvidedProps & {suggestions: User[]}
  > = ({keyword, onSelect, suggestions}) => {
    if (keyword == null) {
      return null;
    }

    return (
      <View
        accessible={false}
      >
        {suggestions
          .filter(one =>
            one.user_handle
              .toLocaleLowerCase()
              .includes(keyword.toLocaleLowerCase()),
          )
          .map(one => (
            <Pressable
              key={one._id}
              onPress={() => {
                onSelect({
                  id: one._id,
                  name: one.user_handle,
                });
                setMentions(prev => [...prev, one]);
              }}
              style={{
                flex: 0,
                padding: 12,
                flexDirection: 'row',
              }}
              accessibilityRole="button"
              accessibilityLabel={`Mention ${one.user_handle}`}
              accessibilityHint="Selects this user to mention in your comment"
            >
              {one.Profile_image ? (
                <Image
                  source={{
                    uri: one.Profile_image && one.Profile_image.startsWith('https')
                      ? one.Profile_image
                      : `${GET_STORAGE_DATA}/${one.Profile_image}`,
                  }}
                  style={[
                    styles.profileImage2,
                    !one.Profile_image && {
                      borderWidth: 0.5,
                      borderColor: 'black',
                    },
                  ]}
                  accessible={false}
                />
              ) : (
                <Image
                  source={{
                    uri: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
                  }}
                  style={[
                    styles.profileImage2,
                    {
                      borderWidth: 0.5,
                      borderColor: 'black',
                    },
                  ]}
                  accessible={false}
                />
              )}

              <Text style={styles.username2}>
                {one.user_handle}
              </Text>
            </Pressable>
          ))}
      </View>
    );
  };

  const usedUserIds = useMemo(
    () =>
      parseValue(newComment, [triggersConfig.mention]).parts.reduce(
        (acc, part) => {
          if (part.data?.id) {
            acc.push(part.data.id);
          }
          return acc;
        },
        [] as string[],
      ),
    [newComment, triggersConfig.mention],
  );

  const filteredUsers = useMemo(
    () =>
      mentionedUsers.filter(
        user => !usedUserIds.includes(user._id),
      ),
    [mentionedUsers, usedUserIds],
  );

  useEffect(() => {
    if (!socket) {
      setFetchingComments(false);
      setCommentLoading(false);
      return;
    }

    setFetchingComments(true);
    socket.emit('fetch-comments', {
      podcastId: route.params.podcastId,
    });

    socket.on('connect', () => {
      console.log('connection established');
      socket.emit('fetch-comments', {
        podcastId: route.params.podcastId,
      });
    });

    socket.on('fetch-comment-processing', (data: boolean) => {
      setFetchingComments(data);
    });

    socket.on('comment-processing', (data: boolean) => {
      setIsSubmitting(data);
    });

    socket.on('like-comment-processing', (data: boolean) => {
      setCommentLikeLoading(data);
    });

    socket.on('error', data => {
      console.log('connection error', data);
      setFetchingComments(false);
      setCommentLoading(false);
    });

    socket.on('fetch-comments', data => {
      console.log('comment loaded');
      if (String(data.podcastId) === String(route.params.podcastId)) {
        setComments(Array.isArray(data.comments) ? data.comments : []);
        setFetchingComments(false);
        setCommentLoading(false);
      }
    });

    // Listen for new comments
    socket.on('comment', data => {
      if (data.podcastId === route.params.podcastId) {
        setComments(prevComments => {
          const newComments = [
            data.comment,
            ...prevComments,
          ];

          if (
            flatListRef.current &&
            newComments.length > 1
          ) {
            flatListRef.current?.scrollToOffset({
              offset: 0,
              animated: true,
            });
          }

          return newComments;
        });
      }
    });

    // Listen for new replies
    socket.on('new-reply', data => {
      if (data.podcastId === route.params.podcastId) {
        setComments(prevComments => {
          return prevComments.map(comment =>
            comment._id === data.parentCommentId
              ? {
                  ...comment,
                  replies: [
                    ...comment.replies,
                    data.reply,
                  ],
                }
              : comment,
          );
        });
      }
    });

    // Listen to edit comment updates
    socket.on('edit-comment', data => {
      setComments(prevComments => {
        return prevComments.map(comment =>
          comment._id === data._id
            ? {...comment, ...data}
            : comment,
        );
      });
    });

    // Listen to like and dislike comment
    socket.on('like-comment', data => {
      setComments(prevComments => {
        return prevComments.map(comment =>
          comment._id === data._id
            ? {...comment, ...data}
            : comment,
        );
      });
    });

    socket.on('delete-comment', data => {
      setComments(prevComments =>
        prevComments.filter(
          comment => comment._id !== data.commentId,
        ),
      );
    });

    return () => {
      socket.off('fetch-comments');
      socket.off('comment');
      socket.off('new-reply');
      socket.off('edit-comment');
      socket.off('delete-comment');
      socket.off('like-comment');
    };
  }, [socket, route.params.podcastId]);

  const handleEditAction = (comment: Comment) => {
    setNewComment(comment.content);
    setEditMode(true);
    setEditCommentId(comment._id);
  };

  const handleDeleteAction = (comment: Comment) => {
    Alert.alert(
      'Alert',
      'Are you sure you want to delete this comment.',
      [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => {
            if (!socket) return;

            socket.emit('delete-comment', {
              commentId: comment._id,
              podcastId: route.params.podcastId,
              userId: user_id,
            });
          },
        },
      ],
      {cancelable: false},
    );
  };

  const handleLikeAction = (comment: Comment) => {
    if (!socket) return;

    socket.emit('like-comment', {
      commentId: comment._id,
      podcastId: route.params.podcastId,
      userId: user_id,
    });
  };

  const handleCommentSubmit = () => {
    if (!newComment.trim()) {
      Alert.alert(
        'Please enter a comment before submitting.',
      );
      return;
    }

    if (!socket) return;

    if (editMode) {
      if (editCommentId) {
        console.log(
          'Edit Comment Id',
          editCommentId,
        );
        console.log(
          'Edit Comment ',
          newComment,
        );
        console.log(
          'Podcast Id',
          route.params.podcastId,
        );
        console.log(
          'User Id',
          user_id,
        );

        socket.emit('edit-comment', {
          commentId: editCommentId,
          content: newComment,
          podcastId: route.params.podcastId,
          userId: user_id,
        });

        setNewComment('');
        setEditCommentId(null);
        setEditMode(false);
      } else {
        Alert.alert('Error: Comment Not Found');
      }
    } else {
      const formatted = replaceTriggerValues(
        newComment,
        ({name}) => `@${name}`,
      );

      const newCommentObj = {
        userId: user_id,
        podcastId: route.params.podcastId,
        content: formatted,
        parentCommentId: null,
        mentionedUsers: mentions,
      };

      socket.emit('comment', newCommentObj);

      setNewComment('');
    }
  };

  const handleReportAction = (
    commentId: string,
    authorId: string,
  ) => {
    navigation.navigate('ReportScreen', {
      articleId: '',
      authorId: authorId,
      commentId: commentId,
      podcastId: podcastId,
    });
  };

  // Screen layout remains interactive while discussions load inline

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.select({
          ios: 0,
          android: 20,
        })}>
        <FlatList
          ref={flatListRef}
          data={comments}
          keyExtractor={(item: Comment) => item._id}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          accessibilityLabel="Podcast discussion comments"
          ListHeaderComponent={
            <YStack gap="$3" marginBottom="$3">
              {/* Podcast Title Card */}
              <View style={styles.podcastTitleCard}>
                <H3
                  fontSize={20}
                  color="#1F2937"
                  fontWeight={'700'}
                  accessibilityRole="header"
                  accessibilityLabel={podcast?.title || 'Podcast title'}>
                  {podcast?.title}
                </H3>
              </View>

              {/* Podcast Image */}
              <View style={styles.imageContainer}>
                <Image
                  source={{
                    uri: podcast?.cover_image.startsWith('http')
                      ? podcast?.cover_image
                      : `${GET_IMAGE}/${podcast?.cover_image}`,
                  }}
                  style={styles.podcastImage}
                  accessible={true}
                  accessibilityRole="image"
                  accessibilityLabel={`Cover image for ${podcast?.title || 'podcast'}`}
                />
              </View>

              {/* View Podcast Button */}
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('PodcastDetail', {
                    trackId: podcastId,
                    audioUrl: podcast?.audio_url ?? '',
                  })
                }
                style={styles.viewPodcastButton}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Listen Now"
                accessibilityHint="Opens the podcast player">
                <Text style={styles.viewPodcastText}>
                  🎧 Listen Now
                </Text>
              </TouchableOpacity>

              {/* Podcast Description */}
              <View style={styles.descriptionCard}>
                <Paragraph
                  color="#4B5563"
                  fontSize={15}
                  lineHeight={22}>
                  {podcast?.description}
                </Paragraph>
              </View>

              {/* Mention Suggestions */}
              <Suggestions
                suggestions={filteredUsers}
                {...triggers.mention}
              />

              {/* Comment Input */}
              <TextInput
                ref={inputRef}
                {...textInputProps}
                style={styles.textInput}
                placeholder="Add a comment..."
                placeholderTextColor="#9CA3AF"
                multiline
                maxLength={MAX_COMMENT_LENGTH}
                accessibilityRole="text"
                accessibilityLabel={
                  editMode
                    ? 'Edit comment'
                    : 'Add a comment'
                }
                accessibilityHint={
                  editMode
                    ? 'Enter changes to your comment'
                    : 'Enter your comment. You can mention users with the at symbol'
                }
              />

              <Text
                style={{
                  fontSize: 12,
                  alignSelf: 'flex-end',
                  marginTop: 4,
                  color:
                    newComment.length >= MAX_COMMENT_LENGTH
                      ? '#EF4444'
                      : newComment.length >= 450
                        ? '#F59E0B'
                        : '#6B7280',
                }}>
                {newComment.length} / {MAX_COMMENT_LENGTH}
              </Text>

              {/* Submit Button */}
              {newComment.length > 0 && (
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={handleCommentSubmit}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={
                    editMode
                      ? 'Update Comment'
                      : 'Submit Comment'
                  }
                  accessibilityHint={
                    editMode
                      ? 'Submits edits to your comment'
                      : 'Posts your comment to this discussion'
                  }>
                  <Text style={styles.submitButtonText}>
                    {commentLoading
                      ? 'Posting...'
                      : editMode
                      ? 'Update Comment'
                      : 'Submit Comment'}
                  </Text>
                </TouchableOpacity>
              )}

              {/* Comments Section Header */}
              <View
                style={styles.commentsHeader}
                accessible={true}
                accessibilityRole="header"
                accessibilityLabel={`${comments.length} ${
                  comments.length === 1
                    ? 'Comment'
                    : 'Comments'
                }`}>
                <Text style={styles.commentsHeaderText}>
                  {comments.length}{' '}
                  {comments.length === 1
                    ? 'Comment'
                    : 'Comments'}
                </Text>
              </View>

              {/* Comments Loading or Empty State */}
              {fetchingComments ? (
                <View style={{ paddingVertical: 40, alignItems: 'center', justifyContent: 'center' }}>
                  <ActivityIndicator size="large" color={PRIMARY_COLOR} />
                  <Text style={{ marginTop: 12, color: '#64748B', fontSize: 14 }}>Loading discussions...</Text>
                </View>
              ) : comments.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text
                    style={styles.emptyIcon}
                    accessible={false}>
                    🎙️
                  </Text>
                  <Text style={styles.emptyTitle}>
                    No discussions yet!
                  </Text>
                  <Text style={styles.emptySubtitle}>
                    Be the first to start the conversation
                  </Text>
                  <TouchableOpacity
                    style={styles.emptyButton}
                    onPress={() =>
                      inputRef.current?.focus()
                    }
                    accessibilityRole="button"
                    accessibilityLabel="Start Discussion"
                    accessibilityHint="Focuses the comment input so you can start a discussion">
                    <Text style={styles.emptyButtonText}>
                      Start Discussion
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : null}
            </YStack>
          }
          renderItem={({item}: {item: Comment}) => (
            <CommentItem
              item={item}
              isSelected={selectedCommentId === item._id}
              userId={user_id}
              setSelectedCommentId={setSelectedCommentId}
              handleEditAction={handleEditAction}
              deleteAction={handleDeleteAction}
              handleLikeAction={handleLikeAction}
              commentLikeLoading={commentLikeLoading}
              handleMentionClick={user_handle => {
                navigation.navigate(
                  'UserProfileScreen',
                  {
                    author_handle: user_handle,
                    userHandle: user_handle,
                  },
                );
              }}
              handleReportAction={handleReportAction}
              isFromArticle={false}
            />
          )}
          ItemSeparatorComponent={() => <View style={{height: 12}} />}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    width: '100%',
    flex: 1,
    backgroundColor: '#F9FAFB',
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120,
    paddingHorizontal: 16,
  },

  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  podcastTitleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  imageContainer: {
    position: 'relative',
  },

  podcastImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },

  viewPodcastButton: {
    backgroundColor: PRIMARY_COLOR,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: PRIMARY_COLOR,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },

  viewPodcastText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },

  descriptionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  commentsHeader: {
    backgroundColor: '#F3F4F6',
    padding: 12,
    marginTop: 8,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY_COLOR,
  },

  commentsHeaderText: {
    fontWeight: '700',
    fontSize: 18,
    color: '#1F2937',
  },

  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#FFFFFF',
  },

  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },

  commentsList: {
    flex: 1,
    marginBottom: 20,
  },

  authorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    marginVertical: 10,
  },

  authorImage: {
    height: 45,
    width: 45,
    borderRadius: 45,
  },

  authorName: {
    fontWeight: '700',
    fontSize: 15,
  },

  authorFollowers: {
    fontWeight: '400',
    fontSize: 13,
  },

  followButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 12,
    borderRadius: 20,
    paddingVertical: 8,
  },

  followButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },

  commentContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 10,
  },

  avatar: {
    fontSize: 30,
    marginRight: 10,
    alignSelf: 'center',
  },

  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginEnd: 4,
  },

  profileImage: {
    height: 60,
    width: 60,
    borderRadius: 30,
    objectFit: 'cover',
    resizeMode: 'contain',
    marginHorizontal: 4,
  },

  profileImage2: {
    height: 30,
    width: 30,
    borderRadius: 15,
    objectFit: 'cover',
    resizeMode: 'contain',
    marginHorizontal: 4,
  },

  commentContent: {
    flex: 1,
  },

  username2: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
    alignSelf: 'center',
  },

  comment: {
    fontSize: 14,
    color: '#555',
    marginVertical: 5,
  },

  timestamp: {
    fontSize: 12,
    color: '#888',
  },

  replyContainer: {
    marginLeft: 20,
    marginTop: 10,
  },

  replyText: {
    fontSize: 14,
    color: '#555',
    fontStyle: 'italic',
  },

  textInput: {
    height: 100,
    borderColor: '#ccc',
    fontSize: wp(5),
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: 'top',
    backgroundColor: '#fff',
    marginTop: 10,
  },

  submitButton: {
    backgroundColor: PRIMARY_COLOR,
    padding: 15,
    marginTop: 20,
    borderRadius: 8,
    alignItems: 'center',
  },

  submitButtonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },

  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 8,
    textAlign: 'center',
  },

  emptySubtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 24,
    textAlign: 'center',
  },

  emptyButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },

  emptyButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default PodcastDiscussion;