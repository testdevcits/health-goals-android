import React, { useMemo, useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppEmptyState,
  AppErrorView,
  AppHeader,
  AppLoader,
  AppText,
} from '../../../components';
import type { ChallengesStackParamList } from '../../../navigations/ChallengesStack';
import { useTheme } from '../../../theme/useTheme';
import { useAppSelector } from '../../../store/hooks';
import ChallengeTabs from './components/ChallengeTabs';
import type {
  Challenge,
  ChallengeLeaderboardGroup,
  LeaderboardPerson,
} from './data/challengesData';
import BadgesTab from './tabs/BadgesTab';
import ChallengesTab from './tabs/ChallengesTab';
import LeaderBoardTab from './tabs/LeaderBoardTab';
import createStyles from './styles.Challenges';
import useChallenges from './useChallenges';

type Props = NativeStackScreenProps<ChallengesStackParamList, 'Challenges'>;

const ChallengesScreen: React.FC<Props> = () => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const currentUser = useAppSelector(state => state.profile.user);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(
    null,
  );

  const {
    activeTab,
    setActiveTab,
    challenges,
    ruleChallenges,
    badges,
    loading,
    loadError,
    walletPoints,
    unreadNotifications,
    refresh,
    joinChallenge,
    joiningChallengeId,
  } = useChallenges();

  const visibleChallenges = useMemo(
    () => [...challenges, ...ruleChallenges],
    [challenges, ruleChallenges],
  );

  const newChallenges = useMemo(
    () => visibleChallenges.filter(item => !item?.joined),
    [visibleChallenges],
  );

  const joinedChallenges = useMemo(
    () => visibleChallenges.filter(item => Boolean(item?.joined)),
    [visibleChallenges],
  );

  const selectedLeaderboardGroup =
    useMemo<ChallengeLeaderboardGroup | null>(() => {
      if (!selectedChallenge) return null;

      const latest =
        visibleChallenges.find(item => item?.id === selectedChallenge.id) ??
        selectedChallenge;

      const entries = latest.leaderboard ?? [];
      if (entries.length === 0) return null;

      const avatarColors = [
        theme.colors.primary,
        theme.colors.primaryDark,
        theme.colors.warning,
        theme.colors.info,
        theme.colors.coral,
        theme.colors.error,
      ];

      const metric = latest.metricLabel || 'steps';
      const targetText = latest.targetLabel
        ? `Goal: ${latest.targetLabel} ${metric}`
        : metric;
      const participantCount = entries.length;
      const subtitle = `${targetText} · ${participantCount} ${participantCount === 1 ? 'participant' : 'participants'
        }`;

      const persons: LeaderboardPerson[] = [...entries]
        .sort((a, b) => a.rank - b.rank)
        .map((entry, index) => {
          const isCurrentUser = Boolean(
            (currentUser?.id &&
              (entry.id === currentUser.id ||
                entry.userId === currentUser.id)) ||
            (currentUser?.name &&
              entry.name.toLowerCase() === currentUser.name.toLowerCase()),
          );

          return {
            rank: entry.rank || index + 1,
            name: entry.name,
            steps: Number(entry.value || 0).toLocaleString(),
            initials:
              entry.name
                .split(/\s+/)
                .filter(Boolean)
                .map((part: string) => part[0])
                .join('')
                .slice(0, 2)
                .toUpperCase() || '?',
            color: avatarColors[index % avatarColors.length],
            streak: isCurrentUser ? 'Your ranking' : undefined,
            isCurrentUser,
            profileImageUrl: entry.profileImageUrl,
            unit: metric,
          };
        });

      return {
        id: latest.id,
        title: latest.title,
        subtitle,
        metricLabel: metric,
        joined: latest.joined,
        participantCount,
        leaderboard: persons,
      };
    }, [selectedChallenge, visibleChallenges, theme.colors, currentUser]);

  if (selectedChallenge) {
    return (
      <View style={styles.container}>
        <AppHeader
          title={selectedChallenge.title}
          subtitle="Challenge leaderboard"
          onBackPress={() => setSelectedChallenge(null)}
          showNotifications={false}
          showProfile={false}
        />

        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={() => refresh(true)}
              colors={[theme.colors.primary]}
              tintColor={theme.colors.primary}
            />
          }
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + 100 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            {selectedLeaderboardGroup ? (
              <LeaderBoardTab
                groups={[selectedLeaderboardGroup]}
                styles={styles}
              />
            ) : (
              <AppEmptyState
                title="No rankings yet"
                description="Rankings will appear here once participants start logging progress."
              />
            )}
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader
        title="Challenges"
        subtitle="Complete, earn badges, stay motivated"
        isBack={false}
        showNotifications={false}
        showProfile={false}
      />

      <ChallengeTabs
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        theme={theme}
        counts={{
          New: newChallenges.length,
          Joined: joinedChallenges.length,
          Badges: badges.filter(b => b.earned).length,
        }}
      />

      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => refresh(true)}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.competitionEntry,
            { marginHorizontal: theme.spacing.base },
          ]}
        >
          <AppText variant="caption" secondary>
            Available points:{' '}
            {walletPoints === null ? '—' : walletPoints.toLocaleString()}
            {unreadNotifications > 0
              ? ` · ${unreadNotifications} unread notifications`
              : ''}
          </AppText>
        </View>

        <View style={styles.content}>
          {loading ? (
            <AppLoader message="Loading your challenges and badges…" />
          ) : loadError ? (
            <AppErrorView
              message={loadError}
              onRefresh={() => {
                refresh(true);
              }}
            />
          ) : null}

          {!loading && !loadError && activeTab === 'New' ? (
            newChallenges.length > 0 ? (
              <ChallengesTab
                challenges={newChallenges}
                totalCount={visibleChallenges.length}
                joinedCount={joinedChallenges.length}
                mode="new"
                onJoin={joinChallenge}
                joiningChallengeId={joiningChallengeId}
              />
            ) : (
              <AppEmptyState
                title="All caught up!"
                description={
                  joinedChallenges.length > 0
                    ? 'You have joined every available challenge. Check the Joined tab for your progress.'
                    : 'Challenges will appear here when they are available.'
                }
              />
            )
          ) : null}

          {!loading && !loadError && activeTab === 'Joined' ? (
            <ChallengesTab
              challenges={joinedChallenges}
              totalCount={visibleChallenges.length}
              joinedCount={joinedChallenges.length}
              mode="joined"
              onSelectChallenge={setSelectedChallenge}
              onSwitchToNew={() => setActiveTab('New')}
            />
          ) : null}

          {!loading && !loadError && activeTab === 'Badges' ? (
            badges.length ? (
              <BadgesTab badges={badges} />
            ) : (
              <AppEmptyState
                title="No badges yet"
                description="Complete activities and challenges to earn badges."
              />
            )
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
};

export default ChallengesScreen;
