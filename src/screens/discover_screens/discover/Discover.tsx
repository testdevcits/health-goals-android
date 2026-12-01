import React from 'react';
import { RefreshControl, ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppEmptyState,
  AppErrorView,
  AppHeader,
  AppLoader,
  SectionHeader,
} from '../../../components';
import { useTheme } from '../../../theme/useTheme';
import { spacing } from '../../../theme/spacing';
import styles from './styles.Discover';
import useDiscover from './useDiscover';
import ProgramDetail from '../program_detail/ProgramDetail';
import ProgramCard from './components/ProgramCard';
import DiscoverClubCard from './components/DiscoverClubCard';
import RecommandedCard from './components/RecommandedCard';

const DiscoverScreen: React.FC = () => {
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();

  const {
    programs,
    clubs,
    habits,
    loading,
    refreshing,
    error,
    refresh,
    selectedProgram,
    setSelectedProgram,
    detailLoading,
    startingProgramId,
    completingDayKey,
    joiningClubId,
    completingHabitId,
    openProgram,
    handleStartProgram,
    handleCompleteProgramDay,
    handleToggleClub,
    handleCompleteHabit,
  } = useDiscover();

  if (selectedProgram) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: colors.backgroundSecondary },
        ]}
      >
        <StatusBar
          barStyle={theme.isDark ? 'light-content' : 'dark-content'}
          backgroundColor={colors.surface}
        />
        <ProgramDetail
          program={selectedProgram}
          detailLoading={detailLoading}
          starting={startingProgramId === selectedProgram.id}
          completingDayKey={completingDayKey}
          onStartProgram={handleStartProgram}
          onCompleteDay={handleCompleteProgramDay}
          onBack={() => setSelectedProgram(null)}
        />
      </View>
    );
  }

  const isEmpty = !programs.length && !clubs.length && !habits.length;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.backgroundSecondary },
      ]}
    >
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.surface}
      />
      <AppHeader
        title="Discover"
        subtitle="Programs, clubs, and daily habits"
        isBack={false}
      />

      {loading ? (
        <AppLoader message="Loading Discover…" />
      ) : error ? (
        <AppErrorView message={error} onRefresh={refresh} />
      ) : isEmpty ? (
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + spacing.xl },
          ]}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
        >
          <AppEmptyState
            title="Nothing to discover yet"
            description="Programs, clubs, and daily habits will appear here once published."
          />
        </ScrollView>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + spacing.xl },
          ]}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
        >
          {programs.length > 0 ? (
            <>
              <SectionHeader
                sectionTitle="Guided Fitness Programs"
                customStyles={styles.sectionTitle}
              />
              {programs.map(program => (
                <ProgramCard
                  key={program.id}
                  program={program}
                  openProgram={openProgram}
                />
              ))}
            </>
          ) : null}

          {clubs.length > 0 ? (
            <>
              <SectionHeader
                sectionTitle="Discover Clubs"
                customStyles={styles.sectionTitle}
              />
              {clubs.map(club => (
                <DiscoverClubCard
                  key={club.id}
                  club={club}
                  loading={joiningClubId === club.id}
                  onToggleJoin={handleToggleClub}
                />
              ))}
            </>
          ) : null}

          {habits.length > 0 ? (
            <>
              <SectionHeader
                sectionTitle="Daily Quick Habits"
                customStyles={styles.sectionTitle}
              />
              {habits.map(habit => (
                <RecommandedCard
                  key={habit.id}
                  item={habit}
                  loading={completingHabitId === habit.id}
                  onComplete={handleCompleteHabit}
                />
              ))}
            </>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
};

export default DiscoverScreen;
