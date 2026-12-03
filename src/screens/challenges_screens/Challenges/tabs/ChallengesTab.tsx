import React, { memo, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppText } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { radius } from '../../../../theme/radius';
import { spacing } from '../../../../theme/spacing';
import type { Challenge } from '../data/challengesData';
import AppIcon from '../../../../assets/appicon/AppIcon';

type CategoryFilter = 'All' | 'Steps' | 'Calories' | 'Distance';

const CATEGORY_FILTERS: CategoryFilter[] = [
  'All',
  'Steps',
  'Calories',
  'Distance',
];

interface ChallengesTabProps {
  challenges: Challenge[];
  totalCount: number;
  joinedCount: number;
  mode: 'new' | 'joined';
  onJoin?: (id: string) => void;
  joiningChallengeId?: string | null;
  onSelectChallenge?: (challenge: Challenge) => void;
  onSwitchToNew?: () => void;
}

const matchesCategory = (
  challenge: Challenge,
  category: CategoryFilter,
): boolean => {
  if (category === 'All') return true;
  const haystack = `${challenge.title} ${challenge.metricLabel ?? ''} ${
    challenge.description
  }`.toLowerCase();
  if (category === 'Steps') return haystack.includes('step');
  if (category === 'Calories')
    return haystack.includes('cal') || haystack.includes('kcal');
  if (category === 'Distance')
    return (
      haystack.includes('km') ||
      haystack.includes('distance') ||
      haystack.includes('run') ||
      haystack.includes('walk')
    );
  return true;
};

const ChallengesTab: React.FC<ChallengesTabProps> = ({
  challenges,
  totalCount,
  joinedCount,
  mode,
  onJoin,
  joiningChallengeId,
  onSelectChallenge,
  onSwitchToNew,
}) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');

  const filteredChallenges = useMemo(
    () => challenges.filter(item => matchesCategory(item, selectedCategory)),
    [challenges, selectedCategory],
  );

  const avatarPalette = [
    colors.primary,
    colors.info,
    colors.warning,
    colors.coral,
  ];

  return (
    <View>
      {/* Header Row matching reference */}
      <View style={localStyles.sectionHeader}>
        <AppText variant="h3" bold>
          {mode === 'new' ? 'Community challenges' : 'Your joined challenges'}
        </AppText>
        <AppText variant="caption" secondary bold>
          {joinedCount}/{totalCount}
        </AppText>
      </View>

      {/* Category Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={localStyles.filterRow}
      >
        {CATEGORY_FILTERS.map(category => {
          const active = selectedCategory === category;
          return (
            <Pressable
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={[
                localStyles.filterChip,
                {
                  backgroundColor: active
                    ? colors.primary
                    : colors.glassSurface,
                  borderColor: active ? colors.primary : colors.glassBorder,
                },
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <AppText
                variant="caption"
                bold
                style={{ color: active ? colors.white : colors.textPrimary }}
              >
                {category}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>

      {filteredChallenges.length === 0 ? (
        <View
          style={[
            localStyles.emptyCard,
            {
              backgroundColor: colors.glassSurface,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <AppIcon name="Trophy" size={28} color={colors.primary} />
          <AppText variant="subtitle2" bold mt={spacing.xs}>
            {mode === 'joined'
              ? 'No joined challenges yet'
              : 'No challenges in this category'}
          </AppText>
          <AppText variant="caption" secondary center>
            {mode === 'joined'
              ? 'Join a community challenge from the New tab to start tracking your progress.'
              : 'Try switching back to All to see every available challenge.'}
          </AppText>
          {mode === 'joined' && onSwitchToNew ? (
            <Pressable
              onPress={onSwitchToNew}
              style={[
                localStyles.emptyActionBtn,
                { backgroundColor: colors.primary },
              ]}
            >
              <AppText variant="buttonSm" color="white">
                Explore New Challenges
              </AppText>
            </Pressable>
          ) : selectedCategory !== 'All' ? (
            <Pressable
              onPress={() => setSelectedCategory('All')}
              style={[
                localStyles.emptyActionBtn,
                { backgroundColor: colors.primary },
              ]}
            >
              <AppText variant="buttonSm" color="white">
                Show All
              </AppText>
            </Pressable>
          ) : null}
        </View>
      ) : (
        <FlatList
          data={filteredChallenges}
          keyExtractor={challenge => challenge.id}
          scrollEnabled={false}
          renderItem={({ item: challenge }) => {
            const Icon = challenge.icon;
            const accentColor = challenge.color || colors.primary;
            const isJoining = joiningChallengeId === challenge.id;
            const leaderboard = challenge.leaderboard ?? [];
            const participantCount = leaderboard.length;
            const topParticipants = leaderboard.slice(0, 3);
            const participantText =
              participantCount > 1
                ? `${topParticipants[0]?.name} and ${participantCount - 1} others`
                : participantCount === 1
                ? `${topParticipants[0]?.name} joined`
                : 'Open for all members';

            return (
              <Pressable
                onPress={() => onSelectChallenge?.(challenge)}
              disabled={!onSelectChallenge}
              style={({ pressed }) => [
                localStyles.card,
                {
                  backgroundColor: colors.glassSurface,
                  borderColor: challenge.joined
                    ? colors.primary
                    : colors.glassBorder,
                  opacity: pressed && onSelectChallenge ? 0.92 : 1,
                },
              ]}
              accessibilityRole={onSelectChallenge ? 'button' : undefined}
              accessibilityLabel={
                onSelectChallenge
                  ? `Open ${challenge.title} leaderboard`
                  : undefined
              }
            >
              {/* Top Visual Banner */}
              <View
                style={[localStyles.banner, { backgroundColor: accentColor }]}
              >
                <LinearGradient
                  colors={['rgba(15, 23, 42, 0.12)', 'rgba(15, 23, 42, 0.62)']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />
                <View style={localStyles.bannerOrbRight} />
                <View style={localStyles.bannerWatermark}>
                  <Icon
                    size={64}
                    color="rgba(255,255,255,0.16)"
                    strokeWidth={1.6}
                  />
                </View>

                <View style={localStyles.bannerTopRow}>
                  <View
                    style={[
                      localStyles.statusPill,
                      {
                        backgroundColor: challenge.joined
                          ? 'rgba(16, 185, 129, 0.9)'
                          : 'rgba(124, 58, 237, 0.9)',
                      },
                    ]}
                  >
                    <AppText variant="caption" color="white" bold>
                      {challenge.joined ? 'Joined' : challenge.status}
                    </AppText>
                  </View>
                </View>

                <View style={localStyles.bannerMetricWrap}>
                  {challenge.targetLabel ? (
                    <AppText variant="h1" color="white" bold>
                      {challenge.targetLabel}
                    </AppText>
                  ) : null}
                  {challenge.metricLabel ? (
                    <AppText variant="caption" style={localStyles.bannerUnit}>
                      {challenge.metricLabel} goal
                    </AppText>
                  ) : null}
                  {challenge.dateLabel ? (
                    <AppText variant="caption" style={localStyles.bannerDate}>
                      {challenge.dateLabel}
                    </AppText>
                  ) : null}
                </View>
              </View>

              {/* Card Body */}
              <View style={localStyles.body}>
                <AppText variant="caption" secondary>
                  {[
                    challenge.status,
                    challenge.metricLabel
                      ? `${challenge.metricLabel} challenge`
                      : 'Community challenge',
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </AppText>

                <AppText variant="subtitle1" bold numberOfLines={2}>
                  {challenge.title}
                </AppText>

                <View style={localStyles.prizeRow}>
                  <View
                    style={[
                      localStyles.prizeBadge,
                      { backgroundColor: colors.warningLight },
                    ]}
                  >
                    <AppIcon name="Trophy" size={13} color={colors.warning} />
                  </View>
                  <AppText
                    variant="caption"
                    secondary
                    numberOfLines={2}
                    style={localStyles.prizeText}
                  >
                    {challenge.description}
                  </AppText>
                </View>

                {challenge.joined ? (
                  <View style={localStyles.progressSection}>
                    <View
                      style={[
                        localStyles.progressTrack,
                        { backgroundColor: colors.primaryLight },
                      ]}
                    >
                      <View
                        style={[
                          localStyles.progressFill,
                          {
                            width: `${Math.min(
                              100,
                              Math.max(4, challenge.progress),
                            )}%`,
                            backgroundColor: accentColor,
                          },
                        ]}
                      />
                    </View>
                    <View style={localStyles.progressFooter}>
                      <AppText variant="caption" secondary>
                        {challenge.progressLabel}
                      </AppText>
                      <AppText
                        variant="caption"
                        bold
                        style={{ color: accentColor }}
                      >
                        {challenge.progress}%
                      </AppText>
                    </View>
                  </View>
                ) : null}

                {/* Footer: Avatars + Join CTA */}
                <View style={localStyles.footerRow}>
                  <View style={localStyles.participantsWrap}>
                    <View style={localStyles.avatarStack}>
                      {topParticipants.length > 0 ? (
                        topParticipants.map((entry, idx) => (
                          <View
                            key={entry.id}
                            style={[
                              localStyles.miniAvatar,
                              {
                                backgroundColor:
                                  avatarPalette[idx % avatarPalette.length],
                                borderColor: colors.surface,
                                marginLeft: idx === 0 ? 0 : -8,
                              },
                            ]}
                          >
                            {entry.profileImageUrl ? (
                              <Image
                                source={{ uri: entry.profileImageUrl }}
                                style={localStyles.miniAvatarImg}
                              />
                            ) : (
                              <AppText
                                variant="caption"
                                color="white"
                                bold
                                style={localStyles.miniAvatarText}
                              >
                                {(entry.name?.[0] || '?').toUpperCase()}
                              </AppText>
                            )}
                          </View>
                        ))
                      ) : (
                        <View
                          style={[
                            localStyles.miniAvatar,
                            {
                              backgroundColor: colors.primaryLight,
                              borderColor: colors.glassBorder,
                            },
                          ]}
                        >
                          <AppIcon
                            name="UsersRound"
                            size={12}
                            color={colors.primary}
                          />
                        </View>
                      )}
                    </View>
                    <AppText
                      variant="caption"
                      secondary
                      numberOfLines={1}
                      style={localStyles.participantLabel}
                    >
                      {participantText}
                    </AppText>
                  </View>

                  {!challenge.joined && challenge.joinable !== false ? (
                    <Pressable
                      onPress={() => onJoin?.(challenge.id)}
                      disabled={isJoining}
                      style={({ pressed }) => [
                        localStyles.joinPill,
                        {
                          backgroundColor: colors.primary,
                          opacity: pressed ? 0.85 : 1,
                        },
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Join ${challenge.title}`}
                    >
                      {isJoining ? (
                        <ActivityIndicator size="small" color={colors.white} />
                      ) : (
                        <AppText variant="buttonSm" color="white">
                          Join
                        </AppText>
                      )}
                    </Pressable>
                  ) : challenge.joined ? (
                    <View
                      style={[
                        localStyles.joinedPill,
                        {
                          backgroundColor: colors.primaryLight,
                          borderColor: colors.primary,
                        },
                      ]}
                    >
                      <AppIcon name="Trophy" size={13} color={colors.primary} />
                      <AppText
                        variant="caption"
                        bold
                        style={{ color: colors.primary }}
                      >
                        Leaderboard
                      </AppText>
                      <AppIcon
                        name="ChevronRight"
                        size={14}
                        color={colors.primary}
                      />
                    </View>
                  ) : null}
                </View>
              </View>
            </Pressable>
            );
          }}
        />
      )}
    </View>
  );
};

const localStyles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingBottom: spacing.md,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  emptyCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.xs,
  },
  emptyActionBtn: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: spacing.base,
  },
  banner: {
    height: 138,
    padding: spacing.base,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  bannerOrbRight: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: -45,
    right: -35,
  },
  bannerWatermark: {
    position: 'absolute',
    left: spacing.base,
    bottom: -8,
  },
  bannerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusPill: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  bannerMetricWrap: {
    alignItems: 'flex-end',
  },
  bannerUnit: {
    color: 'rgba(255,255,255,0.92)',
    fontWeight: '600',
  },
  bannerDate: {
    color: 'rgba(255,255,255,0.78)',
    marginTop: 2,
  },
  body: {
    padding: spacing.base,
    gap: spacing.xs + 2,
  },
  prizeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 2,
  },
  prizeBadge: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prizeText: {
    flex: 1,
  },
  progressSection: {
    marginTop: spacing.xs,
    gap: 4,
  },
  progressTrack: {
    height: 7,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.full,
  },
  progressFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  participantsWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  miniAvatarImg: {
    width: '100%',
    height: '100%',
  },
  miniAvatarText: {
    fontSize: 10,
  },
  participantLabel: {
    flex: 1,
  },
  joinPill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs + 3,
    borderRadius: radius.full,
    minWidth: 74,
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.full,
    borderWidth: 1,
  },
});

export default memo(ChallengesTab);
