import { StyleSheet } from 'react-native';
import { radius } from '../../../theme/radius';
import { spacing } from '../../../theme/spacing';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.sm,
  },

  summaryCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.base,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },

  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  summaryStat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },

  summaryDivider: {
    width: 1,
    height: 28,
  },

  habitProgressWrap: {
    gap: 6,
    paddingTop: spacing.xs,
  },

  habitProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  habitProgressTrack: {
    height: 6,
    borderRadius: radius.full,
    overflow: 'hidden',
  },

  habitProgressFill: {
    height: '100%',
    borderRadius: radius.full,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.lg,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    minHeight: 46,
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },

  searchInput: {
    flex: 1,
    paddingVertical: spacing.xs,
    fontSize: 14,
  },

  filterRow: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingBottom: spacing.md,
  },

  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
  },

  filterCountBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: radius.full,
  },

  sectionTitle: {
    marginHorizontal: 0,
    marginTop: spacing.xs,
  },

  noMatchCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },

  clearFilterButton: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
});

export default styles;
