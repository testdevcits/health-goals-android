import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import React, { memo } from 'react';
import { AppText } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { radius } from '../../../../theme/radius';
import { spacing } from '../../../../theme/spacing';
import AppIcon from '../../../../assets/appicon/AppIcon';
import type { DiscoverQuickHabit } from '../../../../services/discover';

const RecommandedCard = ({
  item,
  loading,
  onComplete,
}: {
  item: DiscoverQuickHabit;
  loading?: boolean;
  onComplete: (item: DiscoverQuickHabit) => void;
}) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const completed = Boolean(item?.completedToday);

  return (
    <Pressable
      onPress={() => !completed && !loading && onComplete(item)}
      disabled={completed || loading}
      style={({ pressed }) => [
        styles.recommendationCard,
        {
          backgroundColor: colors.glassSurface,
          borderColor: completed ? colors.success : colors.glassBorder,
          opacity: pressed && !completed ? 0.9 : 1,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${item?.title}${completed ? ', completed' : ''}`}
    >
      <View
        style={[
          styles.iconBox,
          {
            backgroundColor: completed
              ? colors.successLight
              : colors.primaryLight,
          },
        ]}
      >
        <AppText variant="h3">{item?.emoji || '✨'}</AppText>
      </View>

      <View style={styles.recommendationContent}>
        <View style={styles.recommendationHeading}>
          <AppText
            variant="subtitle2"
            bold
            style={styles.titleText}
            numberOfLines={1}
          >
            {item?.title}
          </AppText>

          {item?.tag ? (
            <View
              style={[styles.tag, { backgroundColor: colors.primaryLight }]}
            >
              <AppText variant="caption" style={{ color: colors.primary }} bold>
                {item?.tag}
              </AppText>
            </View>
          ) : null}
        </View>

        {item?.subtitle ? (
          <AppText variant="caption" secondary numberOfLines={2}>
            {item?.subtitle}
          </AppText>
        ) : null}

        <View style={styles.recommendationFooter}>
          <View style={styles.rewardRow}>
            <View
              style={[
                styles.coinPill,
                { backgroundColor: colors.warningLight },
              ]}
            >
              <AppText variant="caption" style={{ color: colors.warning }} bold>
                +{item?.rewardCoins} points
              </AppText>
            </View>
            <AppText variant="caption" secondary>
              {item?.targetValue} {item?.unit}
            </AppText>
          </View>

          <View
            style={[
              styles.actionPill,
              {
                backgroundColor: completed
                  ? colors.successLight
                  : colors.primary,
              },
            ]}
          >
            {loading ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : completed ? (
              <>
                <AppIcon name="Check" size={14} color={colors.success} />
                <AppText
                  variant="caption"
                  bold
                  style={{ color: colors.success }}
                >
                  Done
                </AppText>
              </>
            ) : (
              <>
                <AppText variant="caption" bold color="white">
                  Complete
                </AppText>
                <AppIcon name="ArrowRight" size={13} color={colors.white} />
              </>
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default memo(RecommandedCard);

const styles = StyleSheet.create({
  recommendationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recommendationContent: {
    flex: 1,
    gap: 5,
  },
  recommendationHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.xs,
  },
  titleText: {
    flex: 1,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  recommendationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: 2,
  },
  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    flex: 1,
  },
  coinPill: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
  },
});
