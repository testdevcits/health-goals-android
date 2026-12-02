import React, { memo, useCallback } from 'react';
import { Image, Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppEmptyState, AppText } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import AppIcon, { type IconName } from '../../../../assets/appicon/AppIcon';
import type { RootStackParamList } from '../../../../navigations/GroupsStack';
import createStyles from './styles.FeedTab';
import type { FeedPost } from '../data';
import type { AvailableGroupItem } from '../components';

type GroupsNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const formatFeedTime = (value: string): string => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  const elapsedMs = Math.max(0, Date.now() - date.getTime());
  const minutes = Math.floor(elapsedMs / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
};

const getActivityIcon = (type?: string): IconName => {
  switch (type) {
    case 'steps':
      return 'Footprints';
    case 'calories':
      return 'HeartPulse';
    case 'workout':
      return 'Dumbbell';
    default:
      return 'Trophy';
  }
};

const getActivityLabel = (type?: string): string => {
  switch (type) {
    case 'steps':
      return 'Steps Milestone';
    case 'calories':
      return 'Calories Burned';
    case 'workout':
      return 'Workout Session';
    case 'distance':
      return 'Distance Covered';
    default:
      return 'Activity Milestone';
  }
};

export interface FeedTabProps {
  posts: FeedPost[];
  availableGroups?: AvailableGroupItem[];
}

const FeedTab: React.FC<FeedTabProps> = ({ posts, availableGroups = [] }) => {
  const { theme } = useTheme();
  const { colors, spacing, radius } = theme;
  const styles = createStyles(colors, spacing, radius);
  const navigation = useNavigation<GroupsNavigationProp>();

  const openCreatePost = useCallback(() => {
    navigation.navigate('CreateFeedPost', {
      availableGroups,
      defaultGroupId: availableGroups[0]?.id,
    });
  }, [availableGroups, navigation]);

  return (
    <View style={styles.container}>
      {posts.length > 0 ? (
        <View style={styles.feedList}>
          {posts.map(post => {
            const displayName =
              post.authorName || post.name || 'Vitality Member';
            const displayTime = formatFeedTime(
              post.time || post.createdAt || '',
            );
            const imageMedia = (post.media || []).filter(
              item => item?.type === 'image' && Boolean(item?.url),
            );

            return (
              <View key={post.id} style={styles.feedCard}>
                {/* Header */}
                <View style={styles.postHeader}>
                  <View
                    style={[
                      styles.postAvatar,
                      { backgroundColor: post.color || colors.primary },
                    ]}
                  >
                    {post.authorProfileImageUrl ? (
                      <Image
                        source={{ uri: post.authorProfileImageUrl }}
                        style={styles.postAvatarImg}
                      />
                    ) : (
                      <AppText variant="subtitle2" color="white" bold>
                        {post.initials || displayName[0]?.toUpperCase() || 'V'}
                      </AppText>
                    )}
                  </View>

                  <View style={styles.postAuthorInfo}>
                    <AppText variant="subtitle2" bold numberOfLines={1}>
                      {displayName}
                    </AppText>

                    <View style={styles.authorMetaRow}>
                      <AppText variant="caption" secondary numberOfLines={1}>
                        {displayTime}
                        {post.group ? ` · ${post.group}` : ''}
                      </AppText>
                      {post.visibility ? (
                        <View style={styles.visibilityBadge}>
                          <AppText
                            variant="caption"
                            bold
                            style={{ color: colors.primary }}
                          >
                            {post.visibility === 'public' ? 'Public' : 'Group'}
                          </AppText>
                        </View>
                      ) : null}
                    </View>
                  </View>

                  {post.emoji ? (
                    <View style={styles.emojiBadge}>
                      <AppText style={styles.postEmoji}>{post.emoji}</AppText>
                    </View>
                  ) : null}
                </View>

                {/* Message */}
                {post.message ? (
                  <AppText variant="body2" style={styles.postMessage}>
                    {post.message}
                  </AppText>
                ) : null}

                {/* Activity Milestone */}
                {post.activity && typeof post.activity.value === 'number' ? (
                  <View style={styles.activityPill}>
                    <View style={styles.activityLeft}>
                      <View style={styles.activityIconBox}>
                        <AppIcon
                          name={getActivityIcon(post.activity.type)}
                          size={16}
                          color={colors.primary}
                        />
                      </View>
                      <View>
                        <AppText variant="caption" secondary>
                          {getActivityLabel(post.activity.type)}
                        </AppText>
                        <AppText variant="subtitle2" bold>
                          {post.activity.value.toLocaleString()}{' '}
                          {post.activity.unit}
                        </AppText>
                      </View>
                    </View>
                    <AppIcon
                      name="CheckCircle"
                      size={18}
                      color={colors.success}
                    />
                  </View>
                ) : null}

                {/* Media Gallery */}
                {imageMedia.length > 0 ? (
                  <View style={styles.mediaWrap}>
                    <Image
                      source={{ uri: imageMedia[0].url }}
                      style={styles.mediaImage}
                      resizeMode="cover"
                    />
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>
      ) : (
        <AppEmptyState
          title="Your feed is quiet"
          description="Be the first one to share a milestone with your group!"
          actionLabel="Share a Milestone"
          onAction={openCreatePost}
        />
      )}

      {/* Floating Action Button */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Create milestone post"
        onPress={openCreatePost}
        style={styles.floatingButton}
      >
        <AppIcon name="Plus" size={26} color="#FFFFFF" strokeWidth={2.4} />
      </Pressable>
    </View>
  );
};

export default memo(FeedTab);
