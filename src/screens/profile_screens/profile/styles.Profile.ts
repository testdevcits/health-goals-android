import { StyleSheet } from 'react-native';
import { spacing } from '../../../theme/spacing';
import { radius } from '../../../theme/radius';
import type { AppColors } from '../../../theme/colors';

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },

    scrollContent: {
      paddingHorizontal: spacing.base,
    },

    profileHeroCard: {
      borderRadius: radius.xxl,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      backgroundColor: colors.glassSurface,
      paddingTop: spacing.lg,
      paddingBottom: spacing.base,
      paddingHorizontal: spacing.base,
      alignItems: 'center',
      marginTop: spacing.sm,
      marginBottom: spacing.md,
    },

    avatarRing: {
      width: 88,
      height: 88,
      borderRadius: radius.full,
      padding: 3,
      alignItems: 'center',
      justifyContent: 'center',
    },

    largeAvatar: {
      width: '100%',
      height: '100%',
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceElevated,
    },

    avatarImage: {
      width: '100%',
      height: '100%',
      borderRadius: radius.full,
    },

    editIconContainer: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 28,
      height: 28,
      borderRadius: radius.full,
      backgroundColor: colors.primary,
      borderWidth: 2,
      borderColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },

    bodyMetricsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      marginTop: spacing.md,
      paddingTop: spacing.md,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.glassBorder,
    },

    bodyMetricItem: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
    },

    bodyMetricValueRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      justifyContent: 'center',
    },

    bodyMetricDivider: {
      width: StyleSheet.hairlineWidth,
      height: 28,
    },

    quickPillsRow: {
      flexDirection: 'row',
      gap: spacing.sm,
      marginBottom: spacing.lg,
    },

    quickPill: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      borderRadius: radius.xl,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      backgroundColor: colors.glassSurface,
      paddingVertical: spacing.sm + 2,
      paddingHorizontal: spacing.md,
    },

    quickPillIcon: {
      width: 34,
      height: 34,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },

    sectionTitle: {
      marginBottom: spacing.sm,
      marginLeft: spacing.xxs,
    },

    menuCard: {
      borderRadius: radius.xl,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      backgroundColor: colors.glassSurface,
      overflow: 'hidden',
      marginBottom: spacing.lg,
    },

    menuRow: {
      minHeight: 58,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 2,
      gap: spacing.md,
    },

    menuIconContainer: {
      width: 36,
      height: 36,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },

    menuTextWrap: {
      flex: 1,
      gap: 1,
    },
  });

export default createStyles;
