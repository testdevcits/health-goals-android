import {
  FlatList,
  Image,
  Pressable,
  View,
  type ListRenderItem,
} from 'react-native';
import React, { memo, useCallback, useMemo } from 'react';
import { AppText } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../../navigations/GroupsStack';
import createStyles from './styles.MyGroups';
import type { Group } from '../data';
import AppIcon from '../../../../assets/appicon/AppIcon';

type GroupsNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const DEFAULT_AVATAR_COLORS = ['#FF6B6B', '#4ECDC4', '#FFCE54', '#A29BFE'];

const MyGroups = ({
  groups,
  avatarColors,
  setCreateModalVisible,
  onJoinGroup,
  discover = false,
  showCreate = true,
}: {
  groups: Group[];
  avatarColors?: string[];
  setCreateModalVisible: (visible: boolean) => void;
  onJoinGroup?: (id: string) => void;
  discover?: boolean;
  showCreate?: boolean;
}) => {
  const avatarPalette = useMemo(
    () =>
      avatarColors && avatarColors.length > 0
        ? avatarColors
        : DEFAULT_AVATAR_COLORS,
    [avatarColors],
  );

  const { theme } = useTheme();
  const { colors, spacing, radius } = theme;
  const styles = useMemo(
    () => createStyles(colors, spacing, radius),
    [colors, spacing, radius],
  );
  const navigation = useNavigation<GroupsNavigationProp>();

  const renderGroup = useCallback<ListRenderItem<Group>>(
    ({ item: group }) => (
      <Pressable
        accessibilityRole="button"
        onPress={() =>
          navigation.navigate('GroupDetails', {
            groupId: group.id,
            name: group.name,
            description: group.description,
            members: group.members,
            private: group.private,
          })
        }
        style={styles.groupCard}
      >
        {group?.imageUrl === null && (
          <View
            style={[
              styles.groupIcon,
              {
                backgroundColor:
                  group?.emoji === '🏃'
                    ? colors.primaryLight
                    : group?.emoji === '💼'
                      ? colors.infoLight
                      : colors.warningLight,
              },
            ]}
          >
            <AppText style={styles.groupEmoji}>{group?.emoji}</AppText>
          </View>
        )}

        {group?.imageUrl !== null && (
          <Image
            source={{ uri: group?.imageUrl }}
            style={{
              width: 52,
              height: 52,
              borderRadius: radius.md,
            }}
          />
        )}

        <View style={styles.groupInfo}>
          <AppText variant="subtitle2" numberOfLines={1}>
            {group?.name}
          </AppText>

          <AppText variant="caption" secondary numberOfLines={2}>
            {group?.description} · {group?.members} members
            {group?.rank ? ` · ${group?.rank}` : ''}
          </AppText>

          <View style={styles.memberAvatars}>
            {(group?.avatars || []).slice(0, 4).map((avatar, i: number) => (
              <View
                key={`${group?.id}-${i}`}
                style={[
                  styles.memberAvatar,
                  {
                    backgroundColor: avatarPalette[i % avatarPalette.length],
                  },
                ]}
              >
                <AppText style={styles.memberAvatarText} bold>
                  {typeof avatar === 'string' ? avatar : avatar.initial}
                </AppText>
              </View>
            ))}

            {group?.members > 4 && (
              <View style={styles.moreMembers}>
                <AppText style={styles.moreMembersText} color="white" bold>
                  +{group?.members - 4}
                </AppText>
              </View>
            )}
          </View>
        </View>

        {discover && !group?.joined ? (
          <Pressable
            onPress={() => onJoinGroup?.(group.id)}
            style={{ padding: spacing.sm }}
          >
            <AppText variant="caption" primary bold>
              Join
            </AppText>
          </Pressable>
        ) : (
          <AppIcon
            name="ChevronRight"
            size={19}
            color={colors.textTertiary}
          />
        )}
      </Pressable>
    ),
    [
      avatarPalette,
      colors.infoLight,
      colors.primaryLight,
      colors.textTertiary,
      colors.warningLight,
      discover,
      navigation,
      onJoinGroup,
      radius.md,
      spacing.sm,
      styles.groupCard,
      styles.groupEmoji,
      styles.groupIcon,
      styles.groupInfo,
      styles.memberAvatar,
      styles.memberAvatarText,
      styles.memberAvatars,
      styles.moreMembers,
      styles.moreMembersText,
    ],
  );

  return (
    <FlatList
      data={groups}
      keyExtractor={item => item?.id}
      renderItem={renderGroup}
      scrollEnabled={false}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.groupList}
      ListFooterComponent={
        showCreate ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setCreateModalVisible(true)}
            style={styles.createGroupButton}
          >
            <AppText variant="buttonSm" primary>
              + Create New Group
            </AppText>
          </Pressable>
        ) : null
      }
    />
  );
};

export default memo(MyGroups);
