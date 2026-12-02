import { StyleSheet } from 'react-native';
import type { AppTheme } from '../../../../../theme';

export const createDailySummaryStyles = (theme: AppTheme) => {
  const { colors, spacing, radius, isDark } = theme;

  return StyleSheet.create({
    summaryContainer: {
      marginHorizontal: spacing.xl,
    },
    summaryRow: {
      flexDirection: 'row',
      gap: spacing.md,
      marginTop: spacing.sm,
    },
    summaryCard: {
      flex: 1,
      minHeight: 135,
      padding: spacing.base,
      borderRadius: radius.xl,
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(255, 255, 255, 0.80)',
      borderWidth: 1,
      borderColor: isDark
        ? 'rgba(255, 255, 255, 0.16)'
        : 'rgba(0, 198, 162, 0.16)',
    },
    runningHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    metricRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      marginTop: spacing.xs,
    },
    bottomIcon: {
      position: 'absolute',
      right: spacing.base,
      bottom: spacing.base,
    },
    playButton: {
      position: 'absolute',
      right: spacing.base,
      bottom: spacing.base,
      width: 24,
      height: 24,
      borderRadius: 17,
      backgroundColor: colors.coral,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
