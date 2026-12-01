import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import React, { memo } from 'react';
import { AppText } from '../../../../components';
import { spacing } from '../../../../theme/spacing';
import { radius } from '../../../../theme/radius';
import { useTheme } from '../../../../theme/useTheme';
import AppIcon from '../../../../assets/appicon/AppIcon';
import type { DiscoverQuickHabit } from '../../../../services/discover';

const RecommandedCard = ({
  item,
  loading = false,
  onComplete,
}: {
  item: DiscoverQuickHabit;
  loading?: boolean;
  onComplete: (habit: DiscoverQuickHabit) => void;
}) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const completed = Boolean(item.completedToday);

  return (
    <Pressable
      onPress={() => !completed && !loading && onComplete(item)}
      disabled={completed || loading}
      style={[
        styles.recommendationCard,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}${completed ? ', completed' : ''}`}
    >
      <View
        style={[
          styles.recommendationAccent,
          { backgroundColor: completed ? colors.success : colors.primary },
        ]}
      />

      <View style={styles.recommendationContent}>
        <View style={styles.recommendationHeading}>
          <AppText variant="subtitle2" bold style={styles.titleText}>
            {item.emoji ? `${item.emoji} ` : ''}
            {item.title}
          </AppText>

          {item.tag ? (
            <View
              style={[styles.tag, { backgroundColor: colors.primaryLight }]}
            >
              <AppText variant="caption" style={{ color: colors.primary }} bold>
                {item.tag}
              </AppText>
            </View>
          ) : null}
        </View>

        {item.subtitle ? (
          <AppText variant="caption" secondary>
            {item.subtitle}
          </AppText>
        ) : null}

        <View style={styles.recommendationFooter}>
          <AppText variant="caption" secondary>
            +{item.rewardCoins} coins · {item.targetValue} {item.unit}
          </AppText>

          <View style={styles.actionWrap}>
            {loading ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : completed ? (
              <>
                <AppIcon name="Check" size={16} color={colors.success} />
                <AppText variant="buttonSm" style={{ color: colors.success }}>
                  Completed
                </AppText>
              </>
            ) : (
              <>
                <AppText variant="buttonSm" primary>
                  Complete
                </AppText>
                <AppIcon name="ArrowRight" size={16} color={colors.primary} />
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
    overflow: 'hidden',
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: spacing.md,
  },
  recommendationAccent: {
    width: 4,
  },
  recommendationContent: {
    flex: 1,
    padding: spacing.md,
    gap: spacing.sm,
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
    paddingVertical: spacing.xxs,
    borderRadius: radius.full,
  },
  recommendationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  actionWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
