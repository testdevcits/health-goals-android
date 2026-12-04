import React, { memo, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import AppIcon from '../../../../../assets/appicon/AppIcon';
import { AppText } from '../../../../../components';
import { useTheme } from '../../../../../theme/useTheme';
import {
  useTodayHealthData,
  type HealthDataState,
} from '../../../../../hooks/useTodayHealthData';
import { createDailySummaryStyles } from './styles.DailySummary';

interface CaloriesDistanceCardProps {
  onViewDetails: () => void;
  healthRefreshKey?: number;
  healthDataState?: HealthDataState;
}

export const CaloriesDistanceCard: React.FC<CaloriesDistanceCardProps> = memo(
  ({
    onViewDetails,
    healthRefreshKey = 0,
    healthDataState: externalHealthDataState,
  }) => {
    const { theme } = useTheme();
    const { colors } = theme;
    const styles = useMemo(() => createDailySummaryStyles(theme), [theme]);
    const internalHealthDataState = useTodayHealthData(
      false,
      healthRefreshKey,
      !externalHealthDataState,
    );
    const healthDataState = externalHealthDataState ?? internalHealthDataState;
    const healthCalories = healthDataState?.data?.calories;
    const healthDistanceMeters = healthDataState?.data?.distanceMeters;

    const displayCalories =
      healthDataState?.loading && healthCalories === undefined
        ? '…'
        : typeof healthCalories === 'number'
        ? Math.round(healthCalories).toLocaleString('en-US')
        : '0';

    const distanceKm =
      typeof healthDistanceMeters === 'number' && healthDistanceMeters > 0
        ? (healthDistanceMeters / 1000).toFixed(2)
        : '0.00';

    return (
      <TouchableOpacity
        style={styles.summaryCard}
        onPress={onViewDetails}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel={`Calories and distance: ${displayCalories} kcal, ${distanceKm} kilometers today`}
      >
        <AppText variant="subtitle2" bold>
          Calories & Distance
        </AppText>

        <View style={styles.metricRow}>
          <AppText variant="body2" bold>
            {displayCalories}
          </AppText>
          <AppText variant="caption" secondary>
            {' '}
            kcal
          </AppText>
        </View>

        <AppText variant="caption" secondary>
          {healthDataState?.loading && healthDistanceMeters === undefined
            ? 'Loading distance…'
            : `${distanceKm} km today`}
        </AppText>

        <View style={styles.bottomIcon}>
          <AppIcon name="Footprints" size={20} color={colors.warning} />
        </View>
      </TouchableOpacity>
    );
  },
);

export default CaloriesDistanceCard;
