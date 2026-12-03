import React, { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { LatLng } from 'react-native-maps';
import { AppText } from '../../../../components';
import AppIcon from '../../../../assets/appicon/AppIcon';
import { useTheme } from '../../../../theme/useTheme';
import { radius } from '../../../../theme/radius';
import { spacing } from '../../../../theme/spacing';
import { formatTime, type Activity } from '../workoutSessionHelpers';
import ActivitySelector from './ActivitySelector';
import WorkoutMap from './WorkoutMap';

interface OutdoorWorkoutViewProps {
  activities: Activity[];
  currentActivity: Activity;
  elapsedSeconds: number;
  isRunning: boolean;
  hasStarted: boolean;
  isAutoPaused: boolean;
  distanceKm: number;
  calories: number;
  avgPace: string;
  routeCoordinates: LatLng[];
  savingWorkout: boolean;
  onSelectActivity: (activity: Activity) => void;
  onStartPause: () => void;
  onFinish: () => void;
  styles: any;
}

const OutdoorWorkoutView: React.FC<OutdoorWorkoutViewProps> = ({
  activities,
  currentActivity,
  elapsedSeconds,
  isRunning,
  hasStarted,
  isAutoPaused,
  distanceKm,
  calories,
  avgPace,
  routeCoordinates,
  savingWorkout,
  onSelectActivity,
  onStartPause,
  onFinish,
  styles,
}) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();

  return (
    <View style={localStyles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={localStyles.scrollContent}
      >
        {!hasStarted ? (
          <ActivitySelector
            activities={activities}
            currentActivityId={currentActivity.id}
            onSelectActivity={onSelectActivity}
            styles={styles}
            colors={colors}
          />
        ) : null}

        {/* Top Rounded Map */}
        <View style={localStyles.mapWrap}>
          <WorkoutMap
            coordinates={routeCoordinates}
            isTracking={isRunning && !isAutoPaused}
            isAutoPaused={isAutoPaused}
            activityColor={currentActivity.color}
            colors={colors}
          />
        </View>

        {/* Performance Stack */}
        <View style={localStyles.metricsStack}>
          <View
            style={[
              localStyles.activityBadge,
              {
                backgroundColor: colors.glassSurface,
                borderColor: isAutoPaused ? colors.warning : colors.glassBorder,
              },
            ]}
          >
            <AppText variant="body2">{currentActivity.emoji}</AppText>
            <AppText variant="label" bold>
              {currentActivity.name}
            </AppText>
            {isAutoPaused ? (
              <View
                style={[
                  localStyles.autoPausedTag,
                  { backgroundColor: colors.warningLight },
                ]}
              >
                <AppText
                  variant="caption"
                  bold
                  style={{ color: colors.warning }}
                >
                  Auto-paused
                </AppText>
              </View>
            ) : null}
          </View>

          <View style={localStyles.metricBlock}>
            <AppText variant="caption" secondary bold>
              Duration
            </AppText>
            <AppText variant="display" bold style={localStyles.durationValue}>
              {formatTime(elapsedSeconds)}
            </AppText>
          </View>

          <View style={localStyles.metricBlock}>
            <AppText variant="caption" secondary bold>
              Distance (km)
            </AppText>
            <AppText
              variant="display"
              bold
              style={[localStyles.distanceValue, { color: colors.primary }]}
            >
              {distanceKm.toFixed(2)}
            </AppText>
          </View>

          {/* Secondary Compact Stats: Pace & Calories */}
          <View
            style={[
              localStyles.secondaryStrip,
              {
                backgroundColor: colors.glassSurface,
                borderColor: colors.glassBorder,
              },
            ]}
          >
            <View style={localStyles.secondaryItem}>
              <AppText variant="caption" secondary>
                Pace
              </AppText>
              <AppText variant="h3" bold>
                {avgPace}
                {avgPace !== '--' ? (
                  <AppText variant="caption" secondary>
                    {' '}
                    /km
                  </AppText>
                ) : null}
              </AppText>
            </View>

            <View
              style={[
                localStyles.secondaryDivider,
                { backgroundColor: colors.glassBorder },
              ]}
            />

            <View style={localStyles.secondaryItem}>
              <AppText variant="caption" secondary>
                Calories
              </AppText>
              <AppText variant="h3" bold>
                {calories}{' '}
                <AppText variant="caption" secondary>
                  kcal
                </AppText>
              </AppText>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Controls matching Google Fit / Health Connect style */}
      <View
        style={[
          localStyles.controlsBar,
          { paddingBottom: Math.max(insets.bottom, spacing.base) },
        ]}
      >
        {!hasStarted ? (
          <Pressable
            onPress={onStartPause}
            style={({ pressed }) => [
              localStyles.singlePillButton,
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.88 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Start ${currentActivity.name}`}
          >
            <AppIcon name="Play" size={22} color="#FFFFFF" fill="#FFFFFF" />
            <AppText variant="button" color="white">
              Start {currentActivity.name}
            </AppText>
          </Pressable>
        ) : isRunning ? (
          <Pressable
            onPress={onStartPause}
            style={({ pressed }) => [
              localStyles.singlePillButton,
              {
                backgroundColor: colors.glassSurfaceStrong,
                borderWidth: 1,
                borderColor: colors.glassBorder,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Pause workout"
          >
            <AppIcon
              name="Pause"
              size={24}
              color={colors.primary}
              fill={colors.primary}
            />
          </Pressable>
        ) : (
          <View style={localStyles.splitButtonsRow}>
            <Pressable
              onPress={onFinish}
              disabled={savingWorkout}
              style={({ pressed }) => [
                localStyles.splitButton,
                {
                  backgroundColor: colors.error,
                  opacity: pressed || savingWorkout ? 0.8 : 1,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Finish and save workout"
            >
              <View style={localStyles.stopSquare} />
            </Pressable>

            <Pressable
              onPress={onStartPause}
              disabled={savingWorkout}
              style={({ pressed }) => [
                localStyles.splitButton,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed || savingWorkout ? 0.85 : 1,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Resume workout"
            >
              <AppIcon name="Play" size={24} color="#FFFFFF" fill="#FFFFFF" />
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
  },
  mapWrap: {
    marginBottom: spacing.lg,
  },
  metricsStack: {
    alignItems: 'center',
    gap: spacing.md,
  },
  activityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
  },
  autoPausedTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  metricBlock: {
    alignItems: 'center',
    gap: 2,
  },
  durationValue: {
    fontSize: 44,
    lineHeight: 50,
    letterSpacing: 0.5,
  },
  distanceValue: {
    fontSize: 56,
    lineHeight: 62,
  },
  secondaryStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderRadius: radius.xl,
    borderWidth: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    marginTop: spacing.xs,
  },
  secondaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  secondaryDivider: {
    width: 1,
    height: 30,
  },
  controlsBar: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.sm,
  },
  singlePillButton: {
    height: 62,
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  splitButtonsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  splitButton: {
    flex: 1,
    height: 62,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stopSquare: {
    width: 18,
    height: 18,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
});

export default memo(OutdoorWorkoutView);
