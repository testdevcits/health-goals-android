import { StyleSheet } from 'react-native';
import type { AppTheme } from '../../../theme';

export const createDeleteAccountStyles = (theme: AppTheme) => {
  const { colors, spacing, radius } = theme;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    scrollContent: {
      paddingHorizontal: spacing.base,
      paddingTop: spacing.md,
      paddingBottom: spacing.xl,
      gap: spacing.md,
    },
    warningCard: {
      borderRadius: radius.xl,
      borderWidth: 1,
      backgroundColor: colors.glassSurface,
      padding: spacing.lg,
      gap: spacing.sm,
    },
    warningHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      marginBottom: spacing.xs,
    },
    iconCircle: {
      width: 48,
      height: 48,
      borderRadius: radius.full,
      backgroundColor: colors.errorLight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    warningTitleWrap: {
      flex: 1,
      gap: 2,
    },
    bulletList: {
      marginTop: spacing.xs,
      gap: spacing.sm,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.sm,
    },
    bulletDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.error,
      marginTop: 7,
    },
    bulletText: {
      flex: 1,
      lineHeight: 20,
    },
    card: {
      borderRadius: radius.xl,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      backgroundColor: colors.glassSurface,
      padding: spacing.base,
      gap: spacing.sm,
    },
    reasonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: spacing.sm + 2,
      paddingHorizontal: spacing.md,
      borderRadius: radius.lg,
      borderWidth: 1,
    },
    radioOuter: {
      width: 18,
      height: 18,
      borderRadius: 9,
      borderWidth: 1.5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioInner: {
      width: 9,
      height: 9,
      borderRadius: 5,
    },
    policyNote: {
      lineHeight: 18,
    },
    checkboxWrap: {
      marginTop: spacing.xs,
    },
    footer: {
      paddingHorizontal: spacing.base,
      paddingTop: spacing.sm,
    },
    deleteButton: {
      borderRadius: radius.lg,
    },
  });
};
