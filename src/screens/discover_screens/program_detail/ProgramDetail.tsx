import React from 'react';
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader, AppText } from '../../../components';
import { spacing } from '../../../theme/spacing';
import { radius } from '../../../theme/radius';
import { useTheme } from '../../../theme/useTheme';
import styles from './styles.ProgramDetails';
import AppIcon from '../../../assets/appicon/AppIcon';
import type {
  DiscoverProgram,
  DiscoverProgramDay,
  DiscoverProgramDetail,
} from '../../../services/discover';

interface ProgramDetailProps {
  program: DiscoverProgramDetail;
  detailLoading: boolean;
  starting: boolean;
  completingDayKey: string | null;
  onStartProgram: (program: DiscoverProgram) => void;
  onCompleteDay: (programId: string, day: DiscoverProgramDay) => void;
  onBack: () => void;
}

const ProgramDetail: React.FC<ProgramDetailProps> = ({
  program,
  detailLoading,
  starting,
  completingDayKey,
  onStartProgram,
  onCompleteDay,
  onBack,
}) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const isEnrolled = Boolean(program.enrollment?.isEnrolled);

  return (
    <>
      <AppHeader
        title={program.title}
        subtitle={`${program.durationDays}-day journey`}
        onBackPress={onBack}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.detailContent,
          { paddingBottom: insets.bottom + spacing.xl },
        ]}
      >
        <View
          style={[
            styles.detailHero,
            { backgroundColor: program.color || colors.primaryDark },
          ]}
        >
          {program.emoji ? (
            <AppText variant="display" color="white">
              {program.emoji}
            </AppText>
          ) : null}

          <AppText variant="h2" color="white">
            {program.title}
          </AppText>

          {program.description || program.subtitle ? (
            <AppText variant="body2" color="white">
              {program.description || program.subtitle}
            </AppText>
          ) : null}
        </View>

        <View style={styles.statsRow}>
          {[
            { value: String(program.durationDays), label: 'Days' },
            ...(program.dailyLabel || program.dailyMinutes
              ? [
                  {
                    value:
                      program.dailyLabel || `${program.dailyMinutes}m`,
                    label: 'Per Day',
                  },
                ]
              : []),
            { value: program.level, label: 'Level' },
            ...(program.rewardCoinsTotal
              ? [{ value: `+${program.rewardCoinsTotal}`, label: 'Coins' }]
              : []),
          ].map(stat => (
            <View
              key={stat.label}
              style={[styles.statCard, { backgroundColor: colors.surface }]}
            >
              <AppText variant="subtitle1" bold center>
                {stat.value}
              </AppText>
              <AppText variant="caption" secondary center>
                {stat.label}
              </AppText>
            </View>
          ))}
        </View>

        {program.included?.length ? (
          <View
            style={[
              styles.includedCard,
              {
                backgroundColor: colors.surface,
                shadowColor: colors.textPrimary,
              },
            ]}
          >
            <AppText variant="subtitle1" bold mb={spacing.md}>
              What is included
            </AppText>

            {program.included.map(item => (
              <View key={item} style={styles.includedRow}>
                <AppIcon name="Check" size={17} color={colors.primary} />
                <AppText variant="body2" style={styles.includedText}>
                  {item}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        {detailLoading ? (
          <View style={{ paddingVertical: spacing.lg, alignItems: 'center' }}>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        ) : program.days?.length ? (
          <View
            style={[
              styles.includedCard,
              {
                backgroundColor: colors.surface,
                shadowColor: colors.textPrimary,
              },
            ]}
          >
            <AppText variant="subtitle1" bold mb={spacing.md}>
              Daily Tasks
            </AppText>

            {program.days.map(day => {
              const isCompleted = day.status === 'COMPLETED';
              const isAvailable = day.status === 'AVAILABLE';
              const isCompleting =
                completingDayKey === `${program.id}:${day.dayNumber}`;

              return (
                <View
                  key={day.dayNumber}
                  style={{
                    borderWidth: 1,
                    borderColor: isAvailable ? colors.primary : colors.border,
                    borderRadius: radius.md,
                    padding: spacing.md,
                    marginBottom: spacing.sm,
                    opacity: day.status === 'LOCKED' ? 0.6 : 1,
                    gap: spacing.xs,
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <AppText variant="subtitle2" bold>
                      Day {day.dayNumber}: {day.title}
                    </AppText>
                    <AppText
                      variant="caption"
                      bold
                      style={{
                        color: isCompleted
                          ? colors.success
                          : isAvailable
                          ? colors.primary
                          : colors.textSecondary,
                      }}
                    >
                      {isCompleted
                        ? 'Completed ✓'
                        : isAvailable
                        ? `+${day.rewardCoins} coins`
                        : 'Locked'}
                    </AppText>
                  </View>

                  {day.description ? (
                    <AppText variant="caption" secondary>
                      {day.description}
                    </AppText>
                  ) : null}

                  <AppText variant="caption" secondary>
                    Goal: {day.targetValue} {day.unit}
                  </AppText>

                  {isEnrolled && isAvailable ? (
                    <Pressable
                      onPress={() => onCompleteDay(program.id, day)}
                      disabled={isCompleting}
                      style={[
                        styles.startButton,
                        {
                          backgroundColor: colors.primary,
                          minHeight: 40,
                          marginTop: spacing.xs,
                        },
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Complete Day ${day.dayNumber}`}
                    >
                      {isCompleting ? (
                        <ActivityIndicator size="small" color={colors.white} />
                      ) : (
                        <AppText variant="buttonSm" color="white" center>
                          Complete & Claim +{day.rewardCoins} Coins
                        </AppText>
                      )}
                    </Pressable>
                  ) : null}
                </View>
              );
            })}
          </View>
        ) : null}

        {!isEnrolled ? (
          <Pressable
            onPress={() => onStartProgram(program)}
            disabled={starting}
            style={[styles.startButton, { backgroundColor: colors.primary }]}
            accessibilityRole="button"
          >
            {starting ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <AppText variant="button" color="white" center>
                Start Program
              </AppText>
            )}
          </Pressable>
        ) : null}

        <Pressable
          onPress={onBack}
          style={styles.laterButton}
          accessibilityRole="button"
        >
          <AppText variant="buttonSm" center>
            {isEnrolled ? 'Back to Discover' : 'Maybe Later'}
          </AppText>
        </Pressable>
      </ScrollView>
    </>
  );
};

export default ProgramDetail;
