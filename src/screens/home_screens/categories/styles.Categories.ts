import { spacing } from '../../../theme/spacing';
import { radius } from '../../../theme/radius';
import { typography } from '../../../theme/typography';
import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  listContent: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  rowSeparator: {
    height: spacing.md,
  },
  categoryCard: {
    flex: 1,
    minWidth: 0,
    minHeight: 80,
    borderRadius: radius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    overflow: 'hidden',
  },
  emojiBox: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  emoji: {
    fontSize: typography.h2.fontSize,
    lineHeight: 29,
  },
  categoryText: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
    gap: spacing.xxs,
  },
  categoryTitle: {
    fontSize: typography.body2.fontSize,
    lineHeight: 18,
    flexShrink: 1,
  },
  categorySubtitle: {
    fontSize: typography.overline.fontSize,
    lineHeight: 14,
    flexShrink: 1,
  },
});

export default styles;
