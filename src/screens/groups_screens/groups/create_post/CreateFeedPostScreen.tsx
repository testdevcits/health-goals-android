import React, { useMemo, useState } from 'react';
import {
  DeviceEventEmitter,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppButton,
  AppHeader,
  AppText,
  CustomSwitch,
} from '../../../../components';
import AppIcon, { type IconName } from '../../../../assets/appicon/AppIcon';
import type { RootStackParamList } from '../../../../navigations/GroupsStack';
import { useTheme } from '../../../../theme/useTheme';
import { authenticatedRequest } from '../../../../services/authenticatedApi';
import { API_ENDPOINTS } from '../../../../constants';
import { apiErrorMessage } from '../../../../services/api';
import { showAppToast } from '../../../../utils/appToast';
import type {
  FeedPostActivity,
  FeedPostPayload,
} from '../components/CreateFeedPostModal';
import { createFeedPostScreenStyles } from './styles.CreateFeedPost';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateFeedPost'>;

const CELEBRATION_EMOJIS = [
  '🎉',
  '🔥',
  '🏆',
  '💪',
  '⚡',
  '👟',
  '🥇',
  '🎯',
  '🌟',
];

const ACTIVITY_OPTIONS: Array<{
  type: FeedPostActivity['type'];
  label: string;
  unit: string;
  defaultValue: string;
  icon: IconName;
}> = [
  {
    type: 'steps',
    label: 'Steps',
    unit: 'steps',
    defaultValue: '10000',
    icon: 'Footprints',
  },
  {
    type: 'workout',
    label: 'Workout',
    unit: 'mins',
    defaultValue: '45',
    icon: 'Dumbbell',
  },
  {
    type: 'distance',
    label: 'Distance',
    unit: 'km',
    defaultValue: '5',
    icon: 'Trophy',
  },
  {
    type: 'calories',
    label: 'Calories',
    unit: 'kcal',
    defaultValue: '420',
    icon: 'HeartPulse',
  },
];

const CreateFeedPostScreen: React.FC<Props> = ({ navigation, route }) => {
  const { theme } = useTheme();
  const { colors, fonts } = theme;
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createFeedPostScreenStyles(theme), [theme]);

  const availableGroups = route.params?.availableGroups ?? [];
  const defaultGroupId =
    route.params?.defaultGroupId || availableGroups[0]?.id || '';

  const [message, setMessage] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState(CELEBRATION_EMOJIS[0]);
  const [selectedGroupId, setSelectedGroupId] = useState(defaultGroupId);
  const [visibility, setVisibility] = useState<'group' | 'public'>('public');

  const [attachActivity, setAttachActivity] = useState(true);
  const [activityType, setActivityType] =
    useState<FeedPostActivity['type']>('steps');
  const [activityValue, setActivityValue] = useState('10000');

  const [mediaUrl, setMediaUrl] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [customUrlText, setCustomUrlText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const activeActivityOption =
    ACTIVITY_OPTIONS.find(opt => opt.type === activityType) ??
    ACTIVITY_OPTIONS[0];

  const handleSelectActivityType = (type: FeedPostActivity['type']) => {
    setActivityType(type);
    const found = ACTIVITY_OPTIONS.find(opt => opt.type === type);
    if (found) {
      setActivityValue(found.defaultValue);
    }
  };

  const handlePickFromGallery = async () => {
    try {
      const image = await ImagePicker.openPicker({
        mediaType: 'photo',
        cropping: true,
        compressImageQuality: 0.8,
        includeBase64: true,
        includeExif: false,
      });
      if (image.data) {
        setMediaUrl(`data:${image.mime || 'image/jpeg'};base64,${image.data}`);
        setShowUrlInput(false);
      } else if (image.path) {
        setMediaUrl(image.path);
        setShowUrlInput(false);
      }
    } catch (error: any) {
      if (error?.code !== 'E_PICKER_CANCELLED') {
        showAppToast('error', 'Could not select photo', apiErrorMessage(error));
      }
    }
  };

  const handleAddUrl = () => {
    if (customUrlText.trim()) {
      setMediaUrl(customUrlText.trim());
      setCustomUrlText('');
      setShowUrlInput(false);
    }
  };

  const handleSubmit = async () => {
    const trimmed = message.trim();
    if (!trimmed) {
      showAppToast(
        'warning',
        'Message required',
        'Write a milestone message before sharing.',
      );
      return;
    }

    const numericActivity = Number(activityValue.replace(/[^0-9.]/g, ''));
    const payload: FeedPostPayload = {
      message: trimmed,
      emoji: selectedEmoji,
      groupId: selectedGroupId || defaultGroupId,
      visibility,
      ...(attachActivity &&
      Number.isFinite(numericActivity) &&
      numericActivity > 0
        ? {
            activity: {
              type: activityType,
              value: numericActivity,
              unit: activeActivityOption.unit,
            },
          }
        : {}),
      ...(mediaUrl.trim()
        ? { media: [{ type: 'image', url: mediaUrl.trim() }] }
        : {}),
    };

    setSubmitting(true);
    try {
      await authenticatedRequest('POST', API_ENDPOINTS.COMMUNITY.FEED, payload);
      DeviceEventEmitter.emit('COMMUNITY_FEED_POST_CREATED');
      showAppToast(
        'success',
        'Milestone Shared!',
        'Your post is now live on the community feed.',
      );
      navigation.goBack();
    } catch (error) {
      showAppToast('error', 'Could not share post', apiErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Share Milestone"
        subtitle="Celebrate your progress with the community"
        onBackPress={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Message & Emoji */}
          <View style={styles.card}>
            <AppText variant="subtitle2" bold>
              Your milestone
            </AppText>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="What did you accomplish today? Share your win..."
              placeholderTextColor={colors.inputPlaceholder}
              multiline
              maxLength={280}
              style={[
                styles.messageInput,
                { color: colors.textPrimary, fontFamily: fonts.regular },
              ]}
            />
            <AppText variant="caption" secondary style={styles.charCount}>
              {message.length}/280
            </AppText>

            <AppText variant="caption" secondary bold>
              Mood & vibe
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.emojiRow}
            >
              {CELEBRATION_EMOJIS.map(emoji => {
                const selected = selectedEmoji === emoji;
                return (
                  <Pressable
                    key={emoji}
                    onPress={() => setSelectedEmoji(emoji)}
                    style={[
                      styles.emojiChip,
                      {
                        backgroundColor: selected
                          ? colors.primaryLight
                          : colors.glassSurfaceStrong,
                        borderColor: selected
                          ? colors.primary
                          : colors.glassBorder,
                      },
                    ]}
                  >
                    <AppText style={styles.emojiText}>{emoji}</AppText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {/* Group & Visibility */}
          <View style={styles.card}>
            {availableGroups.length > 0 ? (
              <>
                <AppText variant="subtitle2" bold>
                  Post to group
                </AppText>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.horizontalChips}
                >
                  {availableGroups.map(group => {
                    const selected = selectedGroupId === group.id;
                    return (
                      <Pressable
                        key={group.id}
                        onPress={() => setSelectedGroupId(group.id)}
                        style={[
                          styles.chip,
                          {
                            backgroundColor: selected
                              ? colors.primary
                              : colors.glassSurfaceStrong,
                            borderColor: selected
                              ? colors.primary
                              : colors.glassBorder,
                          },
                        ]}
                      >
                        <AppText
                          variant="caption"
                          bold
                          style={{
                            color: selected ? colors.white : colors.textPrimary,
                          }}
                        >
                          {group.emoji ? `${group.emoji} ` : ''}
                          {group.name}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </ScrollView>
              </>
            ) : null}

            <AppText variant="subtitle2" bold>
              Visibility
            </AppText>
            <View style={styles.chipsRow}>
              {(
                [
                  { key: 'public', label: 'Public Feed', icon: 'Compass' },
                  { key: 'group', label: 'Group Only', icon: 'UsersRound' },
                ] as const
              ).map(item => {
                const selected = visibility === item.key;
                return (
                  <Pressable
                    key={item.key}
                    onPress={() => setVisibility(item.key)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: selected
                          ? colors.primary
                          : colors.glassSurfaceStrong,
                        borderColor: selected
                          ? colors.primary
                          : colors.glassBorder,
                      },
                    ]}
                  >
                    <AppIcon
                      name={item.icon}
                      size={14}
                      color={selected ? colors.white : colors.textSecondary}
                    />
                    <AppText
                      variant="caption"
                      bold
                      style={{
                        color: selected ? colors.white : colors.textPrimary,
                      }}
                    >
                      {item.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Activity Attachment */}
          <View style={styles.card}>
            <View style={styles.cardHeaderRow}>
              <AppText variant="subtitle2" bold>
                Attach activity highlight
              </AppText>
              <CustomSwitch
                value={attachActivity}
                onValueChange={setAttachActivity}
              />
            </View>

            {attachActivity ? (
              <>
                <View style={styles.chipsRow}>
                  {ACTIVITY_OPTIONS.map(opt => {
                    const selected = activityType === opt.type;
                    return (
                      <Pressable
                        key={opt.type}
                        onPress={() => handleSelectActivityType(opt.type)}
                        style={[
                          styles.chip,
                          {
                            backgroundColor: selected
                              ? colors.primary
                              : colors.glassSurfaceStrong,
                            borderColor: selected
                              ? colors.primary
                              : colors.glassBorder,
                          },
                        ]}
                      >
                        <AppIcon
                          name={opt.icon}
                          size={14}
                          color={selected ? colors.white : colors.primary}
                        />
                        <AppText
                          variant="caption"
                          bold
                          style={{
                            color: selected ? colors.white : colors.textPrimary,
                          }}
                        >
                          {opt.label}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>

                <View style={styles.activityValueRow}>
                  <TextInput
                    value={activityValue}
                    onChangeText={setActivityValue}
                    keyboardType="numeric"
                    placeholder="Enter value"
                    placeholderTextColor={colors.inputPlaceholder}
                    style={[
                      styles.activityValueInput,
                      { color: colors.textPrimary, fontFamily: fonts.medium },
                    ]}
                  />
                  <View style={styles.unitBadge}>
                    <AppText variant="caption" secondary bold>
                      {activeActivityOption.unit}
                    </AppText>
                  </View>
                </View>
              </>
            ) : null}
          </View>

          {/* Media Attachment */}
          <View style={styles.card}>
            <AppText variant="subtitle2" bold>
              Add photo (Optional)
            </AppText>

            {mediaUrl ? (
              <View style={styles.mediaPreviewWrap}>
                <Image
                  source={{ uri: mediaUrl }}
                  style={styles.mediaPreview}
                  resizeMode="cover"
                />
                <Pressable
                  onPress={() => setMediaUrl('')}
                  style={styles.removeMediaBtn}
                  accessibilityRole="button"
                  accessibilityLabel="Remove photo"
                >
                  <AppIcon name="X" size={16} color={colors.white} />
                </Pressable>
              </View>
            ) : (
              <>
                <View style={styles.mediaActionsRow}>
                  <Pressable
                    onPress={handlePickFromGallery}
                    style={styles.mediaActionBtn}
                  >
                    <AppIcon name="Image" size={18} color={colors.primary} />
                    <AppText variant="caption" bold>
                      Choose Photo
                    </AppText>
                  </Pressable>

                  <Pressable
                    onPress={() => setShowUrlInput(prev => !prev)}
                    style={styles.mediaActionBtn}
                  >
                    <AppIcon name="Link2" size={18} color={colors.primary} />
                    <AppText variant="caption" bold>
                      Paste URL
                    </AppText>
                  </Pressable>
                </View>

                {showUrlInput ? (
                  <View style={styles.urlInputRow}>
                    <TextInput
                      value={customUrlText}
                      onChangeText={setCustomUrlText}
                      placeholder="https://example.com/photo.jpg"
                      placeholderTextColor={colors.inputPlaceholder}
                      autoCapitalize="none"
                      autoCorrect={false}
                      style={[
                        styles.urlInput,
                        {
                          color: colors.textPrimary,
                          fontFamily: fonts.regular,
                        },
                      ]}
                    />
                    <Pressable onPress={handleAddUrl} style={styles.urlAddBtn}>
                      <AppText variant="buttonSm" color="white">
                        Add
                      </AppText>
                    </Pressable>
                  </View>
                ) : null}
              </>
            )}
          </View>
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <AppButton
            title="Share Milestone"
            onPress={handleSubmit}
            loading={submitting}
            disabled={!message.trim() || submitting}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default CreateFeedPostScreen;
