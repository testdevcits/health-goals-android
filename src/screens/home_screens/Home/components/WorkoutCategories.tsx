import React, { useCallback } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { AppText, SectionHeader } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { WORKOUT_CATEGORIES } from '../const';
import { createHomeStyles } from '../styles.Home';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../../../navigations/HomeStack';
import { resolveWorkoutActivityId } from '../../workout_sessions/workoutActivities';
import { lightColors } from '../../../../theme/colors';

const WorkoutCategories: React.FC<{ onViewAllPress: () => void }> = ({
  onViewAllPress,
}) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createHomeStyles(theme), [theme]);
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  const renderWorkoutCard = useCallback(
    ({ item }: { item: (typeof WORKOUT_CATEGORIES)[number] }) => (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          styles.workoutCard,
          {
            borderBottomColor: item?.accent,
            borderWidth: 0.3,
            borderColor: lightColors.backgroundSecondary,
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel={`${item?.name}: ${item?.subtitle}`}
        onPress={() =>
          navigation.navigate('WorkoutSession', {
            activityId: resolveWorkoutActivityId(item?.id),
          })
        }
      >
        <View
          style={[
            styles.workoutIconBox,
            {
              backgroundColor: theme.isDark
                ? theme.colors.glassSurface
                : item?.bg,
              borderWidth: 1,
              borderColor: theme.colors.glassBorder,
            },
          ]}
        >
          <Text style={styles.workoutEmoji}>{item?.emoji}</Text>
        </View>
        <AppText variant="subtitle2" bold mb={2}>
          {item?.name}
        </AppText>
        <AppText variant="caption" secondary>
          {item?.subtitle}
        </AppText>
        {/* <View
          style={[styles.workoutAccentBar, { backgroundColor: item?.accent }]}
        /> */}
      </TouchableOpacity>
    ),
    [navigation, styles, theme.colors.glassBorder, theme.colors.glassSurface, theme.isDark],
  );

  return (
    <View>
      <SectionHeader
        sectionTitle="Workout Categories"
        rightText="View all"
        onRightPress={onViewAllPress}
      />
      <FlatList
        data={WORKOUT_CATEGORIES}
        renderItem={renderWorkoutCard}
        keyExtractor={item => item?.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.workoutList}
      />
    </View>
  );
};

export default React.memo(WorkoutCategories);
