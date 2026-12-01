import { Pressable, StyleSheet, View } from 'react-native';
import React, { memo } from 'react';
import { AppText } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { radius } from '../../../../theme/radius';
import { spacing } from '../../../../theme/spacing';
import type { DiscoverProgram } from '../../../../services/discover';

const ProgramCard = ({
  program,
  openProgram,
}: {
  program: DiscoverProgram;
  openProgram: (program: DiscoverProgram) => void;
}) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const isEnrolled = Boolean(program.enrollment?.isEnrolled);
  const ctaText = isEnrolled
    ? `Continue · Day ${program.enrollment?.currentDay ?? 1}`
    : program.buttonText || 'Start Program';
  const dailyMeta =
    program.dailyLabel ||
    (program.dailyMinutes ? `${program.dailyMinutes}m` : null);
  const metaText = [`${program.durationDays}d`, dailyMeta, program.level]
    .filter(Boolean)
    .join(' · ');

  return (
    <Pressable
      onPress={() => openProgram(program)}
      style={[
        styles.programCard,
        { backgroundColor: program.color || colors.primaryDark },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Open ${program.title}`}
    >
      <View style={styles.topRow}>
        <AppText variant="subtitle1" color="white" bold style={styles.title}>
          {program.emoji ? `${program.emoji} ` : ''}
          {program.title}
        </AppText>
        {program.rewardCoinsTotal ? (
          <View style={styles.coinBadge}>
            <AppText variant="caption" color="white" bold>
              +{program.rewardCoinsTotal} coins
            </AppText>
          </View>
        ) : null}
      </View>

      {program.subtitle ? (
        <AppText
          variant="caption"
          color="white"
          style={styles.programDescription}
        >
          {program.subtitle}
        </AppText>
      ) : (
        <View style={{ height: spacing.md }} />
      )}

      <View style={styles.bottomRow}>
        <View
          style={[styles.programButton, { backgroundColor: colors.surface }]}
        >
          <AppText variant="buttonSm" style={{ color: colors.textPrimary }}>
            {ctaText}
          </AppText>
        </View>
        <AppText variant="caption" color="white">
          {metaText}
        </AppText>
      </View>
    </Pressable>
  );
};

export default memo(ProgramCard);

const styles = StyleSheet.create({
  programCard: {
    borderRadius: radius.lg,
    padding: spacing.base,
    marginBottom: spacing.md,
    minHeight: 114,
    justifyContent: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    flex: 1,
  },
  coinBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  programDescription: {
    marginTop: spacing.xxs,
    marginBottom: spacing.md,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  programButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
});
