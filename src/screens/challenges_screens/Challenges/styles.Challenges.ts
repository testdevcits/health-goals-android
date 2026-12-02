import { StyleSheet } from 'react-native';
import type { AppTheme } from '../../../theme';

const createStyles = ({ colors, spacing, radius }: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    scrollContent: {
      flexGrow: 1,
    },
    tabs: {
      flexDirection: 'row',
      marginHorizontal: spacing.base,
      marginTop: spacing.base,
      marginBottom: spacing.md,
      padding: spacing.xs,
      borderRadius: radius.lg,
      backgroundColor: colors.surfaceElevated,
    },
    tab: {
      flex: 1,
      minHeight: 38,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xs,
    },
    activeTab: {
      backgroundColor: colors.surface,
      elevation: 2,
      shadowColor: colors.textPrimary,
      shadowOpacity: 0.06,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
    },
    content: {
      paddingHorizontal: spacing.base,
      paddingTop: spacing.xs,
    },
    challengeChipsScroll: {
      marginBottom: spacing.sm,
    },
    challengeChipsContainer: {
      flexDirection: 'row',
      gap: spacing.xs,
      paddingHorizontal: spacing.xxs,
      paddingVertical: spacing.xxs,
    },
    challengeChip: {
      paddingVertical: spacing.xs + 2,
      paddingHorizontal: spacing.base,
      borderRadius: radius.full,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    activeChallengeChip: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    challengeChipText: {
      color: colors.textSecondary,
    },
    activeChallengeChipText: {
      color: colors.textInverse,
    },
    leaderboardHeading: {
      gap: spacing.xxs,
      paddingHorizontal: spacing.xs,
      marginBottom: spacing.xs,
    },
    podium: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'center',
      marginBottom: spacing.md,
      paddingTop: spacing.md,
      paddingHorizontal: spacing.xs,
    },
    podiumPerson: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
    firstPlacePerson: {
      paddingHorizontal: spacing.xs,
      zIndex: 1,
    },
    podiumAvatar: {
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 3,
      borderColor: colors.surface,
      marginBottom: spacing.xs,
      elevation: 3,
    },
    firstPlaceAvatar: {
      width: 62,
      height: 62,
    },
    otherPlaceAvatar: {
      width: 48,
      height: 48,
    },
    podiumBase: {
      width: '100%',
      borderTopLeftRadius: radius.md,
      borderTopRightRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: spacing.xs,
    },
    firstPlaceBase: {
      height: 64,
    },
    secondPlaceBase: {
      height: 48,
    },
    thirdPlaceBase: {
      height: 38,
    },
    leaderboardCard: {
      backgroundColor: colors.glassSurface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      overflow: 'hidden',
      marginTop: spacing.xs,
    },
    competitionCard: {
      backgroundColor: colors.glassSurface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      marginBottom: spacing.md,
      overflow: 'hidden',
    },
    competitionList: {
      paddingBottom: spacing.sm,
    },
    competitionAccent: {
      height: 4,
      width: '100%',
    },
    competitionCardContent: {
      padding: spacing.md,
      gap: spacing.md,
    },
    competitionCardHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    competitionIcon: {
      width: 42,
      height: 42,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    competitionTitleWrap: {
      flex: 1,
      gap: spacing.xxs,
    },
    competitionStatus: {
      borderRadius: radius.full,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs + 1,
    },
    competitionGoalRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
    },
    competitionGoalItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    competitionDate: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    myProgressCard: {
      padding: spacing.md,
      gap: spacing.sm,
      borderRadius: radius.md,
      backgroundColor: colors.backgroundSecondary,
    },
    myProgressHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    myProgressTitle: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    achievedBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xxs,
    },
    competitionProgressTrack: {
      height: 8,
      borderRadius: radius.full,
      backgroundColor: colors.surfaceElevated,
      overflow: 'hidden',
    },
    competitionProgressFill: {
      height: '100%',
      borderRadius: radius.full,
    },
    competitionLeaderboard: {
      gap: spacing.xs,
    },
    competitionRank: {
      width: 24,
      height: 24,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.primaryLight,
    },
    leaderboardName: {
      flex: 1,
    },
    competitionEntry: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingVertical: spacing.xs,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.border,
    },
    leaderboardRow: {
      minHeight: 60,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
      gap: spacing.sm,
    },
    currentUserRow: {
      backgroundColor: colors.primaryLight,
    },
    lastLeaderboardRow: {
      borderBottomWidth: 0,
    },
    rankCircle: {
      width: 25,
      height: 25,
      borderRadius: radius.full,
      backgroundColor: colors.backgroundSecondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    smallAvatar: {
      width: 34,
      height: 34,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
    leaderboardDetails: {
      flex: 1,
      minWidth: 0,
    },
    stepsColumn: {
      alignItems: 'flex-end',
      minWidth: 58,
    },
    challengeCard: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      borderLeftWidth: 4,
      padding: spacing.md,
      marginBottom: spacing.md,
      gap: spacing.sm,
      elevation: 1,
      shadowColor: colors.textPrimary,
      shadowOpacity: 0.035,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
    },
    challengeHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.xs,
    },
    challengeTitleRow: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    challengeTitle: {
      flexShrink: 1,
    },
    statusPill: {
      borderRadius: radius.full,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xxs,
    },
    progressTrack: {
      height: 7,
      backgroundColor: colors.surfaceElevated,
      borderRadius: radius.full,
      overflow: 'hidden',
      marginTop: spacing.xs,
    },
    progressFill: {
      height: '100%',
      borderRadius: radius.full,
    },
    progressFooter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    browseButton: {
      minHeight: 46,
      borderRadius: radius.lg,
      borderWidth: 1.5,
      borderColor: colors.primary,
      borderStyle: 'dashed',
      backgroundColor: colors.primaryLight,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      marginTop: spacing.xs,
    },
    badgesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    badgeCard: {
      minHeight: 118,
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      paddingHorizontal: spacing.xs,
      paddingVertical: spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 1,
      shadowColor: colors.textPrimary,
      shadowOpacity: 0.035,
      shadowRadius: 5,
      shadowOffset: { width: 0, height: 2 },
    },
    badgeIcon: {
      width: 48,
      height: 48,
      borderRadius: radius.full,
      backgroundColor: colors.warningLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: spacing.sm,
    },
    badgeEmoji: {
      // fontSize: 27,
    },
    lockedBadge: {
      opacity: 0.55,
    },
    lockedBadgeIcon: {
      backgroundColor: colors.surfaceElevated,
    },
    badgeTitle: {
      marginBottom: spacing.xxs,
    },
  });

export type ChallengesStyles = ReturnType<typeof createStyles>;

export default createStyles;
