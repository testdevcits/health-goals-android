import React, { memo, useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { AppText } from '../../../../../components';
import { showAppToast } from '../../../../../utils/appToast';
import AppIcon from '../../../../../assets/appicon/AppIcon';
import { useTheme } from '../../../../../theme/useTheme';
import {
  getElapsedMilliseconds,
  getWorkoutSession,
  subscribeToWorkoutSession,
  type WorkoutSession,
} from '../../../workout_sessions/workoutSessionStore';
import { getWorkoutActivity } from '../../../workout_sessions/workoutActivities';
import type { HealthDataState } from '../../../../../hooks/useTodayHealthData';
import { createDailySummaryStyles } from './styles.DailySummary';

interface LiveWorkoutCardProps {
  navigation: any;
  healthDataState?: HealthDataState;
}

const formatDuration = (totalSeconds: number) => {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const LiveWorkoutCard: React.FC<LiveWorkoutCardProps> = memo(
  ({ navigation }) => {
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = React.useMemo(
      () => createDailySummaryStyles(theme),
      [theme],
    );

    const [workoutSession, setWorkoutSession] = useState<WorkoutSession | null>(
      null,
    );
    const [now, setNow] = useState(Date.now());

    useEffect(() => {
      let mounted = true;
      const refreshSession = () => {
        getWorkoutSession()
          .then(session => {
            if (mounted) {
              setWorkoutSession(session);
            }
          })
          .catch(error => {
            showAppToast(
              'error',
              'Workout session unavailable',
              error instanceof Error ? error.message : String(error),
            );
          });
      };

      const unsubscribe = subscribeToWorkoutSession(refreshSession);
      refreshSession();

      return () => {
        mounted = false;
        unsubscribe();
      };
    }, []);

    useEffect(() => {
      if (!workoutSession || workoutSession.startedAtMilliseconds === null) {
        return;
      }

      const interval = setInterval(() => setNow(Date.now()), 1000);
      return () => clearInterval(interval);
    }, [workoutSession]);

    const activity = workoutSession
      ? getWorkoutActivity(workoutSession.activityId)
      : null;
    const isRunning =
      workoutSession !== null && workoutSession.startedAtMilliseconds !== null;
    const elapsedSeconds = workoutSession
      ? Math.floor(getElapsedMilliseconds(workoutSession, now) / 1000)
      : 0;

    const distanceKm = (() => {
      if (!activity) return '0.00';
      if (activity.isOutdoor) {
        const meters = workoutSession?.distanceMeters ?? 0;
        return (meters / 1000).toFixed(2);
      }
      return ((activity.speedKmh * elapsedSeconds) / 3600).toFixed(2);
    })();

    const workoutCalories = (() => {
      if (!activity) return 0;
      if (activity.isOutdoor) {
        if (workoutSession?.calories !== undefined) {
          return workoutSession.calories;
        }
        const distNum = parseFloat(distanceKm);
        if (distNum <= 0 || activity.speedKmh <= 0) {
          return 0;
        }
        const movingMinutes = (distNum / activity.speedKmh) * 60;
        return Math.floor(movingMinutes * activity.caloriesPerMinute);
      }
      return Math.floor((elapsedSeconds / 60) * activity.caloriesPerMinute);
    })();

    const hasSession = Boolean(workoutSession && activity);
    const accentColor = !hasSession
      ? colors.primary
      : isRunning
      ? colors.primary
      : colors.warning;

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        accessibilityRole="button"
        onPress={() => navigation.navigate('WorkoutSession')}
        style={[
          styles.liveWorkoutBanner,
          hasSession && {
            borderColor: accentColor,
          },
        ]}
        accessibilityLabel={
          hasSession && activity
            ? `${activity.name} ${
                isRunning ? 'in progress' : 'paused'
              }: ${formatDuration(
                elapsedSeconds,
              )}, ${distanceKm} kilometers, ${workoutCalories} kcal`
            : 'Start workout, tap to choose and track an activity'
        }
      >
        <View style={styles.liveWorkoutLeft}>
          <View
            style={[
              styles.liveWorkoutIconBox,
              {
                backgroundColor: hasSession
                  ? `${accentColor}22`
                  : colors.primaryLight,
                borderColor: `${accentColor}44`,
              },
            ]}
          >
            {hasSession && activity ? (
              <Text style={{ fontSize: 20 }}>{activity.emoji}</Text>
            ) : (
              <AppIcon name="Dumbbell" size={19} color={colors.primary} />
            )}
          </View>

          <View style={styles.liveWorkoutCopy}>
            <View style={styles.liveWorkoutTitleRow}>
              <AppText variant="subtitle2" bold numberOfLines={1}>
                {hasSession && activity ? activity.name : 'Start Workout'}
              </AppText>
              {hasSession ? (
                <View
                  style={[
                    styles.liveWorkoutStatusPill,
                    { backgroundColor: `${accentColor}24` },
                  ]}
                >
                  <AppText
                    variant="caption"
                    bold
                    style={{ color: accentColor, fontSize: 10 }}
                  >
                    {isRunning ? 'LIVE' : 'PAUSED'}
                  </AppText>
                </View>
              ) : null}
            </View>

            <AppText variant="caption" secondary numberOfLines={1}>
              {hasSession
                ? `${formatDuration(
                    elapsedSeconds,
                  )} · ${distanceKm} km · ${workoutCalories} kcal`
                : 'Track your run, walk, cycle & more'}
            </AppText>
          </View>
        </View>

        <View
          style={[styles.liveWorkoutCta, { backgroundColor: accentColor }]}
          accessible={false}
        >
          <AppIcon
            name={hasSession && isRunning ? 'Pause' : 'Play'}
            size={15}
            color={colors.white}
            fill={colors.white}
          />
        </View>
      </TouchableOpacity>
    );
  },
);

export default LiveWorkoutCard;
