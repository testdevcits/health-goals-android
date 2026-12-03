import React, { useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../../theme/useTheme';
import {
  AppEmptyState,
  AppErrorView,
  AppHeader,
  AppLoader,
  AppText,
} from '../../../components';
import AppIcon from '../../../assets/appicon/AppIcon';
import type { RootStackParamList } from '../../../navigations/AppNavigation';
import createStyles from './styles.Groups';
import FeedTab from './tabs/FeedTab';
import MyGroups from './tabs/MyGroups';
import CreateGroupModal from './components/CreateGroupModal';

import useGroups, { GroupTab } from './useGroups';

const avatarColors = ['#FF8278', '#579CF4', '#00C6A2', '#FF9B38', '#8175F5'];

const GroupsScreen: React.FC = () => {
  const { theme } = useTheme();
  const { colors, spacing, radius } = theme;
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const styles = useMemo(
    () => createStyles(colors, spacing, radius),
    [colors, spacing, radius],
  );
  const {
    activeTab,
    setActiveTab,
    groups,
    posts,
    loading,
    loadError,
    refresh,
    createModalVisible,
    setCreateModalVisible,
    groupName,
    setGroupName,
    groupDescription,
    setGroupDescription,
    selectedIcon,
    setSelectedIcon,
    isPrivate,
    setIsPrivate,
    createLoading,

    handleCreateGroup,
    joinGroup,
  } = useGroups();

  return (
    <View style={styles.container}>
      {/* Header */}

      <AppHeader
        title="Groups & Community"
        subtitle={'Your teams, friends, and accountability pods'}
        isBack={false}
      />

      {/* My Groups / Feed selector */}
      <View style={styles.tabs}>
        {(['My Groups', 'Feed'] as GroupTab[]).map(tab => {
          const selected = activeTab === tab;

          return (
            <Pressable
              key={tab}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, selected && styles.activeTab]}
            >
              <AppText
                variant="label"
                center
                style={
                  selected
                    ? { color: colors.textPrimary }
                    : { color: colors.textSecondary }
                }
                medium={selected}
              >
                {tab}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      {/* Main content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {loading ? (
          <AppLoader
            message={
              activeTab === 'Feed'
                ? 'Loading community feed…'
                : 'Loading groups…'
            }
          />
        ) : loadError ? (
          <AppErrorView
            message={loadError}
            onRefresh={() => {
              refresh();
            }}
          />
        ) : activeTab !== 'Feed' ? (
          groups.length ? (
            <MyGroups
              groups={groups}
              avatarColors={avatarColors}
              setCreateModalVisible={() => navigation.navigate('CreateGroup')}
              onJoinGroup={joinGroup}
              discover={activeTab === 'Discover'}
              showCreate={activeTab === 'My Groups'}
            />
          ) : (
            <AppEmptyState
              title={
                activeTab === 'Discover'
                  ? 'No groups to discover'
                  : 'No groups yet'
              }
              description={
                activeTab === 'Discover'
                  ? 'New communities will appear here when available.'
                  : 'Create a group or explore communities to get started.'
              }
              actionLabel={
                activeTab === 'Discover' ? undefined : 'Create a group'
              }
              onAction={
                activeTab === 'Discover'
                  ? undefined
                  : () => navigation.navigate('CreateGroup')
              }
            />
          )
        ) : (
          <FeedTab
            posts={posts}
            availableGroups={groups.map(g => ({
              id: g.id,
              name: g.name,
              emoji: g.emoji,
            }))}
          />
        )}
      </ScrollView>

      {/* Create Milestone FAB (pinned cleanly outside ScrollView) */}
      {activeTab === 'Feed' && !loading && !loadError ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Share a milestone"
          onPress={() =>
            navigation.navigate('CreateFeedPost', {
              availableGroups: groups.map(g => ({
                id: g.id,
                name: g.name,
                emoji: g.emoji,
              })),
              defaultGroupId: groups[0]?.id,
            })
          }
          style={({ pressed }) => [
            {
              position: 'absolute',
              right: spacing.base,
              bottom: Math.max(insets.bottom, 12) + 84,
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing.xs,
              paddingHorizontal: spacing.base,
              height: 48,
              borderRadius: radius.full,
              backgroundColor: colors.primary,
              elevation: 6,
              shadowColor: colors.primary,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              opacity: pressed ? 0.88 : 1,
            },
          ]}
        >
          <AppIcon name="Plus" size={20} color="#FFFFFF" strokeWidth={2.4} />
          <AppText variant="buttonSm" color="white">
            Share
          </AppText>
        </Pressable>
      ) : null}

      {/* Create Group bottom sheet */}
      <CreateGroupModal
        createModalVisible={createModalVisible}
        setCreateModalVisible={setCreateModalVisible}
        groupName={groupName}
        setGroupName={setGroupName}
        groupDescription={groupDescription}
        setGroupDescription={setGroupDescription}
        selectedIcon={selectedIcon}
        setSelectedIcon={setSelectedIcon}
        isPrivate={isPrivate}
        setIsPrivate={setIsPrivate}
        createLoading={createLoading}
        handleCreateGroup={handleCreateGroup}
      />
    </View>
  );
};

export default GroupsScreen;
