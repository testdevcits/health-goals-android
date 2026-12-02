import { Pressable, StyleSheet, View } from 'react-native';
import React, { memo } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { AppText } from '../../../../components';
import AppIcon from '../../../../assets/appicon/AppIcon';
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
  const currentDay = program.enrollment?.currentDay ?? 1;
  const completedDays = Math.max(
    0,
    Math.min(program.durationDays, currentDay - 1),
  );
  const progressPct =
    program.durationDays > 0
      ? Math.round((completedDays / program.durationDays) * 100)
      : 0;

  const ctaText = isEnrolled
    ? `Continue · Day ${currentDay}`
    : program.buttonText || 'Start Program';
  const dailyMeta =
    program.dailyLabel ||
    (program.dailyMinutes ? `${program.dailyMinutes}m/day` : null);
  const metaText = [`${program.durationDays} days`, dailyMeta]
    .filter(Boolean)
    .join(' · ');
  const baseColor = program.color || colors.primaryDark;

  return (
    <Pressable
      onPress={() => openProgram(program)}
      style={({ pressed }) => [
        styles.programCard,
        { backgroundColor: baseColor },
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Open ${program.title}`}
    >
      <LinearGradient
        colors={['rgba(255,255,255,0.14)', 'rgba(0,0,0,0.32)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.orbTopRight} />
      <View style={styles.orbBottomLeft} />

      <View style={styles.topRow}>
        <View style={styles.titleCluster}>
          {program.emoji ? (
            <View style={styles.emojiBadge}>
              <AppText variant="subtitle1">{program.emoji}</AppText>
            </View>
          ) : null}
          <View style={styles.titleTextWrap}>
            <AppText variant="subtitle1" color="white" bold numberOfLines={2}>
              {program.title}
            </AppText>
            {program.level ? (
              <AppText variant="caption" style={styles.levelText}>
                {program.level}
              </AppText>
            ) : null}
          </View>
        </View>

        {program.rewardCoinsTotal ? (
          <View style={styles.coinBadge}>
            <AppIcon name="Trophy" size={12} color="#FDE68A" />
            <AppText variant="caption" color="white" bold>
              +{program.rewardCoinsTotal}
            </AppText>
          </View>
        ) : null}
      </View>

      {program.subtitle ? (
        <AppText
          variant="caption"
          style={styles.programDescription}
          numberOfLines={2}
        >
          {program.subtitle}
        </AppText>
      ) : null}

      {isEnrolled ? (
        <View style={styles.progressWrap}>
          <View style={styles.progressHeader}>
            <AppText variant="caption" style={styles.progressLabel}>
              Journey progress
            </AppText>
            <AppText variant="caption" color="white" bold>
              {completedDays}/{program.durationDays} days
            </AppText>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.max(8, progressPct)}%` },
              ]}
            />
          </View>
        </View>
      ) : null}

      <View style={styles.bottomRow}>
        <View style={[styles.programButton, { backgroundColor: colors.white }]}>
          <AppText variant="buttonSm" style={{ color: '#0F172A' }}>
            {ctaText}
          </AppText>
          <AppIcon name="ArrowRight" size={14} color="#0F172A" />
        </View>

        <View style={styles.metaPill}>
          <AppIcon name="Clock" size={12} color="rgba(255,255,255,0.88)" />
          <AppText variant="caption" style={styles.metaText}>
            {metaText}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
};

export default memo(ProgramCard);

const styles = StyleSheet.create({
  programCard: {
    borderRadius: radius.xl,
    padding: spacing.base,
    marginBottom: spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  pressed: {
    opacity: 0.93,
    transform: [{ scale: 0.99 }],
  },
  orbTopRight: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -55,
    right: -35,
  },
  orbBottomLeft: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: -40,
    left: -20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  titleCluster: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  emojiBadge: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  titleTextWrap: {
    flex: 1,
    gap: 2,
  },
  levelText: {
    color: 'rgba(255,255,255,0.82)',
    textTransform: 'capitalize',
  },
  coinBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.24)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  programDescription: {
    color: 'rgba(255,255,255,0.88)',
    marginTop: spacing.sm,
    lineHeight: 18,
  },
  progressWrap: {
    marginTop: spacing.md,
    gap: 6,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    color: 'rgba(255,255,255,0.8)',
  },
  progressTrack: {
    height: 6,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.22)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.full,
    backgroundColor: '#FFFFFF',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  programButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  metaText: {
    color: 'rgba(255,255,255,0.92)',
  },
});
