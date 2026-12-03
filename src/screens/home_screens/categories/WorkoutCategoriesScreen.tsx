import React, { useCallback } from 'react';
import { FlatList, Pressable, StatusBar, View } from 'react-native';
import { AppHeader, AppText } from '../../../components';
import { useTheme } from '../../../theme/useTheme';
import styles from './styles.Categories';
import { categories, WorkoutCategory } from './consts';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../../navigations/HomeStack';
import { resolveWorkoutActivityId } from '../workout_sessions/workoutActivities';

type Props = NativeStackScreenProps<HomeStackParamList, 'Categories'>;

const RowSeparator = () => <View style={styles.rowSeparator} />;

const WorkoutCategoriesScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { colors } = theme;

  const renderCategory = useCallback(
    ({ item }: { item: WorkoutCategory }) => (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item?.title}, ${item?.subtitle}`}
        onPress={() =>
          navigation.navigate('WorkoutSession', {
            activityId: resolveWorkoutActivityId(item?.id),
          })
        }
        style={({ pressed }) => [
          styles.categoryCard,
          {
            backgroundColor: colors.glassSurface,
            borderWidth: 1,
            borderColor: colors.glassBorder,
            opacity: pressed ? 0.8 : 1,
          },
        ]}
      >
        <View
          style={[
            styles.emojiBox,
            {
              backgroundColor: theme.isDark
                ? colors.glassSurface
                : item?.tint,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <AppText style={styles.emoji}>{item?.emoji}</AppText>
        </View>
        <View style={styles.categoryText}>
          <AppText
            variant="subtitle2"
            bold
            numberOfLines={2}
            style={styles.categoryTitle}
          >
            {item?.title}
          </AppText>
          <AppText
            variant="caption"
            color="textSecondary"
            numberOfLines={2}
            style={styles.categorySubtitle}
          >
            {item?.subtitle}
          </AppText>
        </View>
      </Pressable>
    ),
    [colors.glassBorder, colors.glassSurface, navigation, theme.isDark],
  );

  return (
    <View style={[styles.safeArea, { backgroundColor: 'transparent' }]}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      {/* Header */}

      <AppHeader
        title="Workout Categories"
        subtitle="Choose an activity to track"
        onBackPress={() => navigation.goBack()}
      />

      {/* Workout grid */}
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={item => item?.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        ItemSeparatorComponent={RowSeparator}
        removeClippedSubviews
        initialNumToRender={10}
        windowSize={7}
      />
    </View>
  );
};

export default WorkoutCategoriesScreen;
