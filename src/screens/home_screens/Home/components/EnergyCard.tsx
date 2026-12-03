import React from 'react';
import { Pressable, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { AppShimmer, AppText } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { createHomeStyles } from '../styles.Home';
import { useIsFocused } from '@react-navigation/native';
import { authenticatedRequest } from '../../../../services/authenticatedApi';
import { API_ENDPOINTS } from '../../../../constants';
import {
  useTodayHealthData,
  type HealthDataState,
} from '../../../../hooks/useTodayHealthData';
import { getCurrentUser } from '../../../../services/profile';
import { storageService } from '../../../../storage/storageService';
import { calculateActivityStreak } from '../../../../utils/activityStreak';

export const CACHE_KEY_ENERGY_CARD = 'cache_energy_card';

export type CachedEnergyCardData = {
  energy: number;
  streakPeriod: number;
  stepsTarget: number;
  hasActivity: boolean;
};

const CIRCLE_SIZE = 88;
const STROKE_WIDTH = 7;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const EnergyCircle: React.FC<{ energy: number }> = ({ energy }) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const progress = Math.max(0, Math.min(100, energy));
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress / 100);

  return (
    <View
      style={{
        width: CIRCLE_SIZE,
        height: CIRCLE_SIZE,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Svg
        width={CIRCLE_SIZE}
        height={CIRCLE_SIZE}
        viewBox={`0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`}
        style={{ position: 'absolute' }}
      >
        {/* Gray background track */}
        <Circle
          cx={CIRCLE_SIZE / 2}
          cy={CIRCLE_SIZE / 2}
          r={RADIUS}
          stroke={colors.white}
          opacity={0.25}
          strokeWidth={STROKE_WIDTH}
          fill="none"
        />

        {/* Energy progress */}
        <Circle
          cx={CIRCLE_SIZE / 2}
          cy={CIRCLE_SIZE / 2}
          r={RADIUS}
          stroke={colors.white}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          strokeDashoffset={strokeDashoffset}
          rotation="-90"
          origin={`${CIRCLE_SIZE / 2}, ${CIRCLE_SIZE / 2}`}
        />
      </Svg>

      <AppText variant="body2" bold color="textInverse">
        {Math.round(progress)}
      </AppText>

      <AppText variant="caption" color="textInverse" style={{ marginTop: -2 }}>
        ENERGY
      </AppText>
    </View>
  );
};

const EnergyCard: React.FC<{
  healthRefreshKey?: number;
  healthDataState?: HealthDataState;
}> = ({ healthRefreshKey = 0, healthDataState: externalHealthDataState }) => {
  const internalHealthDataState = useTodayHealthData(
    false,
    healthRefreshKey,
    !externalHealthDataState,
  );
  const { data: todayHealthData, syncVersion } =
    externalHealthDataState ?? internalHealthDataState;
  const isFocused = useIsFocused();
  const [energy, setEnergy] = React.useState(() => {
    return (
      storageService.getObject<CachedEnergyCardData>(CACHE_KEY_ENERGY_CARD)
        ?.energy ?? 0
    );
  });
  const [streakPeriod, setStreakPeriod] = React.useState(() => {
    return (
      storageService.getObject<CachedEnergyCardData>(CACHE_KEY_ENERGY_CARD)
        ?.streakPeriod ?? 0
    );
  });
  const [stepsTarget, setStepsTarget] = React.useState(() => {
    return (
      storageService.getObject<CachedEnergyCardData>(CACHE_KEY_ENERGY_CARD)
        ?.stepsTarget ?? 10000
    );
  });
  const [loading, setLoading] = React.useState(() => {
    return !storageService.getObject<CachedEnergyCardData>(
      CACHE_KEY_ENERGY_CARD,
    );
  });
  const [loadError, setLoadError] = React.useState(false);
  const [hasActivity, setHasActivity] = React.useState(() => {
    return (
      storageService.getObject<CachedEnergyCardData>(CACHE_KEY_ENERGY_CARD)
        ?.hasActivity ?? false
    );
  });
  const [retryCount, setRetryCount] = React.useState(0);

  const localStepsRef = React.useRef(todayHealthData?.steps);
  localStepsRef.current = todayHealthData?.steps;
  const stepsTargetRef = React.useRef(stepsTarget);
  stepsTargetRef.current = stepsTarget;
  const streakRef = React.useRef(streakPeriod);
  streakRef.current = streakPeriod;

  // Instant local update when Health Connect steps change (no redundant API calls)
  React.useEffect(() => {
    const localSteps = todayHealthData?.steps;
    if (typeof localSteps !== 'number') return;
    const target = stepsTargetRef.current || 10000;
    setEnergy(Math.min(100, Math.round((localSteps / target) * 100)));
    if (localSteps > 0) {
      setHasActivity(true);
      setLoadError(false);
    }
  }, [todayHealthData?.steps, stepsTarget]);

  React.useEffect(() => {
    if (!isFocused) return;
    let active = true;
    const cached = storageService.getObject<CachedEnergyCardData>(
      CACHE_KEY_ENERGY_CARD,
    );
    if (!cached && (localStepsRef.current ?? 0) <= 0) {
      setLoading(true);
    }
    setLoadError(false);

    Promise.allSettled([
      authenticatedRequest<{
        totals?: {
          steps?: number;
          workoutMinutes?: number;
          meditationMinutes?: number;
        };
        creditedCoins?: number;
      }>('GET', API_ENDPOINTS.ACTIVITY.TODAY),
      getCurrentUser(),
      authenticatedRequest<{
        items: Array<{
          day: string;
          creditedCoins?: number;
          totals?: {
            steps?: number;
            workoutMinutes?: number;
            meditationMinutes?: number;
          };
        }>;
      }>('GET', `${API_ENDPOINTS.ACTIVITY.HISTORY}?limit=30`),
    ])
      .then(([dayResult, profileResult, historyResult]) => {
        if (!active) return;

        const day =
          dayResult.status === 'fulfilled' ? dayResult.value : undefined;
        const profile =
          profileResult.status === 'fulfilled'
            ? profileResult.value
            : undefined;
        const history =
          historyResult.status === 'fulfilled'
            ? historyResult.value
            : undefined;

        const allFailed = !day && !profile && !history;
        const localSteps = localStepsRef.current;

        if (allFailed) {
          // Only show error if we have neither cached data nor local Health Connect steps
          if (!cached && (localSteps ?? 0) <= 0) {
            setLoadError(true);
          }
          return;
        }

        const target =
          profile?.healthGoals?.steps || stepsTargetRef.current || 10000;
        // Health Connect's aggregate is the device's deduplicated daily total.
        // Prefer it over the backend settlement total, which can lag until sync
        // and points processing finish.
        const steps = localSteps ?? day?.totals?.steps ?? 0;
        const nextEnergy = Math.min(100, Math.round((steps / target) * 100));
        const nextHasActivity =
          steps > 0 ||
          Boolean(day?.totals?.workoutMinutes) ||
          Boolean(day?.totals?.meditationMinutes) ||
          (history?.items || []).some(item =>
            Boolean(
              item?.totals?.steps ||
                item?.totals?.workoutMinutes ||
                item?.totals?.meditationMinutes,
            ),
          ) ||
          Boolean(cached?.hasActivity);

        const nextStreak = history
          ? calculateActivityStreak(history.items || [], day)
          : streakRef.current;

        setHasActivity(nextHasActivity);
        setStepsTarget(target);
        setEnergy(nextEnergy);
        setStreakPeriod(nextStreak);
        setLoadError(false);

        storageService.setObject(CACHE_KEY_ENERGY_CARD, {
          energy: nextEnergy,
          streakPeriod: nextStreak,
          stepsTarget: target,
          hasActivity: nextHasActivity,
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isFocused, syncVersion, healthRefreshKey, retryCount]);
  const { theme } = useTheme();
  const { colors } = theme;
  const styles = React.useMemo(() => createHomeStyles(theme), [theme]);

  return (
    <View style={styles.energyCard}>
      {loading ? (
        <AppShimmer
          style={[styles.energyStatus, styles.energyLoading]}
          highlightColor={colors.whiteOverlay65}
        >
          <View
            style={[
              styles.energyLoadingCircle,
              { backgroundColor: colors.whiteOverlay17 },
            ]}
          />
          <View style={styles.energyLoadingText}>
            <View
              style={[styles.energyLoadingLine, styles.energyLoadingLineTitle]}
            />
            <View
              style={[
                styles.energyLoadingLine,
                styles.energyLoadingLineDescription,
              ]}
            />
            <View
              style={[
                styles.energyLoadingLine,
                styles.energyLoadingLineFootnote,
              ]}
            />
          </View>
        </AppShimmer>
      ) : loadError ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retry loading progress"
          onPress={() => {
            setLoading(true);
            setLoadError(false);
            setRetryCount(c => c + 1);
          }}
          style={styles.energyStatus}
        >
          <AppText variant="subtitle1" bold color="textInverse">
            Progress unavailable
          </AppText>
          <AppText variant="caption" color="textInverse">
            Tap to retry.
          </AppText>
        </Pressable>
      ) : !hasActivity ? (
        <View style={styles.energyStatus}>
          <AppText variant="subtitle1" bold color="textInverse">
            No activity yet
          </AppText>
          <AppText variant="caption" color="textInverse">
            Your steps and streak will appear here after activity syncs.
          </AppText>
        </View>
      ) : (
        <>
          <EnergyCircle energy={energy} />

          {/* Right side with a subtle circular gray background */}
          <View style={styles.energyRight}>
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                width: 190,
                height: 190,
                borderRadius: 95,
                backgroundColor: colors.white,
                opacity: 0.1,
                right: -95,
                top: -65,
              }}
            />

            <AppText variant="subtitle1" bold color="textInverse" mb={4}>
              You're doing great! 🎯
            </AppText>

            <AppText
              variant="caption"
              color="textInverse"
              style={styles.energyDescription}
            >
              Today’s synced steps goal is {stepsTarget.toLocaleString()}. Your
              progress is{' '}
              <AppText variant="caption" bold color="textInverse">
                {energy}%.
              </AppText>
            </AppText>

            <View style={styles.streakPill}>
              <Text style={styles.streakEmoji}>🔥</Text>
              <AppText variant="caption" bold color="textInverse">
                {streakPeriod}-day streak
              </AppText>
            </View>
          </View>
        </>
      )}
    </View>
  );
};

export default React.memo(EnergyCard);
