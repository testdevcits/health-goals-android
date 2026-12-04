import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppButton, AppHeader, AppText } from '../../../components';
import { spacing } from '../../../theme/spacing';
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
  const completedCount = (program.days || []).filter(
    day => day.status === 'COMPLETED',
  ).length;
  const totalDays = program.days?.length || program.durationDays || 0;
  const progressPct =
    totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0;

  return (
    <>
      <AppHeader
        title={program.title}
        subtitle={`${program.durationDays}-day guided journey`}
        onBackPress={onBack}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.detailContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Hero Card */}
        <View
          style={[
            styles.detailHero,
            { backgroundColor: program.color || colors.primaryDark },
          ]}
        >
          <LinearGradient
            colors={['rgba(255,255,255,0.14)', 'rgba(0,0,0,0.34)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroOrbTopRight} />
          <View style={styles.heroOrbBottomLeft} />

          <View style={styles.heroTopRow}>
            {program.emoji ? (
              <View style={styles.heroEmojiBox}>
                <AppText variant="h2">{program.emoji}</AppText>
              </View>
            ) : (
              <View />
            )}
            {program.level ? (
              <View style={styles.heroLevelBadge}>
                <AppText variant="caption" color="white" bold>
                  {program.level}
                </AppText>
              </View>
            ) : null}
          </View>

          <AppText variant="h2" color="white" bold>
            {program.title}
          </AppText>

          {program.description || program.subtitle ? (
            <AppText variant="body2" style={styles.heroSubtitle}>
              {program.description || program.subtitle}
            </AppText>
          ) : null}

          {isEnrolled && totalDays > 0 ? (
            <View style={styles.heroProgressWrap}>
              <View style={styles.heroProgressHeader}>
                <AppText
                  variant="caption"
                  style={{ color: 'rgba(255,255,255,0.85)' }}
                >
                  Journey progress
                </AppText>
                <AppText variant="caption" color="white" bold>
                  {completedCount}/{totalDays} days ({progressPct}%)
                </AppText>
              </View>
              <View style={styles.heroProgressTrack}>
                <View
                  style={[
                    styles.heroProgressFill,
                    {
                      width: `${Math.max(
                        progressPct > 0 ? 6 : 0,
                        progressPct,
                      )}%`,
                    },
                  ]}
                />
              </View>
            </View>
          ) : null}
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {[
            { value: String(program.durationDays), label: 'Days' },
            ...(program.dailyLabel || program.dailyMinutes
              ? [
                {
                  value: program.dailyLabel || `${program.dailyMinutes}m`,
                  label: 'Per Day',
                },
              ]
              : []),
            { value: program.level, label: 'Level' },
            ...(program.rewardCoinsTotal
              ? [{ value: `+${program.rewardCoinsTotal}`, label: 'Points' }]
              : []),
          ].map(stat => (
            <View
              key={stat.label}
              style={[
                styles.statCard,
                {
                  backgroundColor: colors.glassSurface,
                  borderColor: colors.glassBorder,
                },
              ]}
            >
              <AppText variant="subtitle1" bold center numberOfLines={1}>
                {stat.value}
              </AppText>
              <AppText variant="caption" secondary center>
                {stat.label}
              </AppText>
            </View>
          ))}
        </View>

        {/* What is included */}
        {program.included?.length ? (
          <View
            style={[
              styles.includedCard,
              {
                backgroundColor: colors.glassSurface,
                borderColor: colors.glassBorder,
              },
            ]}
          >
            <AppText variant="subtitle1" bold mb={spacing.md}>
              What is included
            </AppText>

            {program.included.map(item => (
              <View key={item} style={styles.includedRow}>
                <View
                  style={[
                    styles.includedCheckBadge,
                    { backgroundColor: colors.primaryLight },
                  ]}
                >
                  <AppIcon name="Check" size={14} color={colors.primary} />
                </View>
                <AppText variant="body2" style={styles.includedText}>
                  {item}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}

        {/* Daily Tasks */}
        {detailLoading ? (
          <View style={{ paddingVertical: spacing.lg, alignItems: 'center' }}>
            <ActivityIndicator size="small" color={colors.primary} />
          </View>
        ) : program.days?.length ? (
          <View
            style={[
              styles.includedCard,
              {
                backgroundColor: colors.glassSurface,
                borderColor: colors.glassBorder,
              },
            ]}
          >
            <AppText variant="subtitle1" bold mb={spacing.md}>
              Daily Tasks
            </AppText>

            <FlatList
              data={program.days}
              keyExtractor={day => String(day.dayNumber)}
              scrollEnabled={false}
              renderItem={({ item: day }) => {
                const isCompleted = day.status === 'COMPLETED';
                const isAvailable = day.status === 'AVAILABLE';
                const isCompleting =
                  completingDayKey === `${program.id}:${day.dayNumber}`;

                return (
                  <View
                    style={[
                      styles.dayCard,
                      {
                        backgroundColor: isAvailable
                          ? colors.glassSurfaceStrong
                          : colors.glassSurface,
                        borderColor: isCompleted
                          ? colors.success
                          : isAvailable
                            ? colors.primary
                            : colors.glassBorder,
                        opacity: day.status === 'LOCKED' ? 0.65 : 1,
                      },
                    ]}
                  >
                    <View style={styles.dayHeader}>
                      <View style={styles.dayTitleRow}>
                        <View
                          style={[
                            styles.dayStatusIcon,
                            {
                              backgroundColor: isCompleted
                                ? colors.successLight
                                : isAvailable
                                  ? colors.primaryLight
                                  : colors.surfaceElevated,
                            },
                          ]}
                        >
                          {isCompleted ? (
                            <AppIcon
                              name="Check"
                              size={14}
                              color={colors.success}
                            />
                          ) : isAvailable ? (
                            <AppIcon
                              name="Play"
                              size={13}
                              color={colors.primary}
                            />
                          ) : (
                            <AppIcon
                              name="LockKeyhole"
                              size={13}
                              color={colors.textTertiary}
                            />
                          )}
                        </View>
                        <AppText
                          variant="subtitle2"
                          bold
                          style={styles.dayTitleText}
                        >
                          Day {day.dayNumber}: {day.title}
                        </AppText>
                      </View>

                      <View
                        style={[
                          styles.dayBadge,
                          {
                            backgroundColor: isCompleted
                              ? colors.successLight
                              : isAvailable
                                ? colors.primaryLight
                                : colors.surfaceElevated,
                          },
                        ]}
                      >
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
                            ? 'Completed'
                            : isAvailable
                              ? `+${day.rewardCoins} points`
                              : 'Locked'}
                        </AppText>
                      </View>
                    </View>

                    {day.description ? (
                      <AppText variant="caption" secondary>
                        {day.description}
                      </AppText>
                    ) : null}

                    <View style={styles.dayMetaRow}>
                      <AppIcon
                        name="Footprints"
                        size={12}
                        color={colors.textTertiary}
                      />
                      <AppText variant="caption" secondary>
                        Goal: {day.targetValue} {day.unit}
                      </AppText>
                    </View>

                    {isEnrolled && isAvailable ? (
                      <AppButton
                        title={`Complete & Claim +${day.rewardCoins} Points`}
                        onPress={() => onCompleteDay(program.id, day)}
                        loading={isCompleting}
                        style={styles.dayActionButton}
                      />
                    ) : null}
                  </View>
                );
              }}
            />
          </View>
        ) : null}

        {!isEnrolled ? (
          <AppButton
            title="Start Program"
            onPress={() => onStartProgram(program)}
            loading={starting}
            style={styles.startButton}
          />
        ) : null}

        {/* <AppButton
          title="Back to Discover"
          variant="ghost"
          onPress={onBack}
          style={styles.laterButton}
        /> */}
      </ScrollView>
    </>
  );
};

export default ProgramDetail;
