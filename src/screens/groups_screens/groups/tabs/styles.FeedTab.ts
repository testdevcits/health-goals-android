import { StyleSheet } from 'react-native';

const createStyles = (colors: any, spacing: any, radius: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      position: 'relative',
      minHeight: 400,
    },

    feedList: {
      paddingHorizontal: spacing.base,
      paddingBottom: 100,
    },

    floatingButton: {
      position: 'absolute',
      bottom: 92,
      right: spacing.base,
      width: 56,
      height: 56,
      borderRadius: radius.full,
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 8,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 8,
      zIndex: 99,
    },

    feedCard: {
      backgroundColor: colors.glassSurface,
      borderRadius: radius.xl,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      padding: spacing.base,
      marginBottom: spacing.md,
      gap: spacing.sm + 2,
    },

    postHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm + 2,
    },

    postAvatar: {
      width: 42,
      height: 42,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },

    postAvatarImg: {
      width: '100%',
      height: '100%',
    },

    postAuthorInfo: {
      flex: 1,
      minWidth: 0,
      gap: 2,
    },

    authorMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 6,
    },

    visibilityBadge: {
      paddingHorizontal: 7,
      paddingVertical: 1,
      borderRadius: radius.full,
      backgroundColor: colors.primaryLight,
    },

    emojiBadge: {
      width: 36,
      height: 36,
      borderRadius: radius.md,
      backgroundColor: colors.glassSurfaceStrong,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      alignItems: 'center',
      justifyContent: 'center',
    },

    postEmoji: {
      fontSize: 18,
    },

    postMessage: {
      lineHeight: 21,
    },

    activityPill: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 2,
      borderRadius: radius.lg,
      backgroundColor: colors.glassSurfaceStrong,
      borderWidth: 1,
      borderColor: colors.glassBorder,
    },

    activityLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },

    activityIconBox: {
      width: 32,
      height: 32,
      borderRadius: radius.md,
      backgroundColor: colors.primaryLight,
      alignItems: 'center',
      justifyContent: 'center',
    },

    mediaWrap: {
      borderRadius: radius.lg,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.glassBorder,
    },

    mediaImage: {
      width: '100%',
      height: 210,
      backgroundColor: colors.surfaceElevated,
    },
  });

export default createStyles;
