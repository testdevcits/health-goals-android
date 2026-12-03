import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppEmptyState,
  AppErrorView,
  AppHeader,
  AppLoader,
  AppText,
  SectionHeader,
} from '../../../components';
import AppIcon from '../../../assets/appicon/AppIcon';
import { spacing } from '../../../theme/spacing';
import { useTheme } from '../../../theme/useTheme';
import ProgramDetail from '../program_detail/ProgramDetail';
import DiscoverClubCard from './components/DiscoverClubCard';
import ProgramCard from './components/ProgramCard';
import RecommandedCard from './components/RecommandedCard';
import styles from './styles.Discover';
import useDiscover from './useDiscover';

type DiscoverFilter = 'all' | 'programs' | 'clubs' | 'habits';

const DiscoverScreen = () => {
  const { theme } = useTheme();
  const { colors, fonts } = theme;
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<DiscoverFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const {
    programs,
    clubs,
    habits,
    loading,
    refreshing,
    error,
    selectedProgram,
    detailLoading,
    startingProgramId,
    completingDayKey,
    joiningClubId,
    completingHabitId,
    setSelectedProgram,
    refresh,
    openProgram,
    handleStartProgram,
    handleCompleteProgramDay,
    handleToggleClub,
    handleCompleteHabit,
  } = useDiscover();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPrograms = useMemo(() => {
    if (!normalizedQuery) return programs;
    return programs.filter(item =>
      [item?.title, item?.subtitle, item?.level]
        .filter(Boolean)
        .some(field => String(field).toLowerCase().includes(normalizedQuery)),
    );
  }, [programs, normalizedQuery]);

  const filteredClubs = useMemo(() => {
    if (!normalizedQuery) return clubs;
    return clubs.filter(item =>
      [item?.name, item?.city, item?.goalTag, item?.description]
        .filter(Boolean)
        .some(field => String(field).toLowerCase().includes(normalizedQuery)),
    );
  }, [clubs, normalizedQuery]);

  const filteredHabits = useMemo(() => {
    if (!normalizedQuery) return habits;
    return habits.filter(item =>
      [item?.title, item?.subtitle, item?.tag]
        .filter(Boolean)
        .some(field => String(field).toLowerCase().includes(normalizedQuery)),
    );
  }, [habits, normalizedQuery]);

  const enrolledCount = useMemo(
    () => programs.filter(item => item?.enrollment?.isEnrolled).length,
    [programs],
  );
  const joinedClubsCount = useMemo(
    () => clubs.filter(item => item?.isJoined).length,
    [clubs],
  );
  const completedHabitsCount = useMemo(
    () => habits.filter(item => item?.completedToday).length,
    [habits],
  );
  const habitPct =
    habits.length > 0
      ? Math.round((completedHabitsCount / habits.length) * 100)
      : 0;

  if (selectedProgram) {
    return (
      <View style={[styles.container, { backgroundColor: 'transparent' }]}>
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
  const showPrograms =
    (activeFilter === 'all' || activeFilter === 'programs') &&
    filteredPrograms.length > 0;
  const showClubs =
    (activeFilter === 'all' || activeFilter === 'clubs') &&
    filteredClubs.length > 0;
  const showHabits =
    (activeFilter === 'all' || activeFilter === 'habits') &&
    filteredHabits.length > 0;
  const hasVisibleResults = showPrograms || showClubs || showHabits;

  const filterChips: Array<{
    key: DiscoverFilter;
    label: string;
    count: number;
  }> = [
      {
        key: 'all',
        label: 'All',
        count:
          filteredPrograms.length + filteredClubs.length + filteredHabits.length,
      },
      { key: 'programs', label: 'Programs', count: filteredPrograms.length },
      { key: 'clubs', label: 'Clubs', count: filteredClubs.length },
      { key: 'habits', label: 'Habits', count: filteredHabits.length },
    ];

  return (
    <View style={[styles.container, { backgroundColor: 'transparent' }]}>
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
            { paddingBottom: insets.bottom + 100 },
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
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + 100 },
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
          {/* Overview Strip */}
          <View
            style={[
              styles.summaryCard,
              {
                backgroundColor: colors.glassSurface,
                borderColor: colors.glassBorder,
              },
            ]}
          >
            <View style={styles.summaryRow}>
              <View style={styles.summaryStat}>
                <AppText variant="h3" bold color="primary">
                  {enrolledCount}
                </AppText>
                <AppText variant="caption" secondary>
                  Active Programs
                </AppText>
              </View>
              <View
                style={[
                  styles.summaryDivider,
                  { backgroundColor: colors.glassBorder },
                ]}
              />
              <View style={styles.summaryStat}>
                <AppText variant="h3" bold>
                  {joinedClubsCount}
                </AppText>
                <AppText variant="caption" secondary>
                  Joined Clubs
                </AppText>
              </View>
              <View
                style={[
                  styles.summaryDivider,
                  { backgroundColor: colors.glassBorder },
                ]}
              />
              <View style={styles.summaryStat}>
                <AppText variant="h3" bold style={{ color: colors.success }}>
                  {completedHabitsCount}/{habits.length}
                </AppText>
                <AppText variant="caption" secondary>
                  Habits Today
                </AppText>
              </View>
            </View>

            {habits.length > 0 ? (
              <View style={styles.habitProgressWrap}>
                <View style={styles.habitProgressHeader}>
                  <AppText variant="caption" secondary>
                    Daily habit momentum
                  </AppText>
                  <AppText variant="caption" bold color="primary">
                    {habitPct}%
                  </AppText>
                </View>
                <View
                  style={[
                    styles.habitProgressTrack,
                    { backgroundColor: colors.primaryLight },
                  ]}
                >
                  <View
                    style={[
                      styles.habitProgressFill,
                      {
                        backgroundColor: colors.primary,
                        width: `${Math.max(habitPct > 0 ? 6 : 0, habitPct)}%`,
                      },
                    ]}
                  />
                </View>
              </View>
            ) : null}
          </View>

          {/* Search Bar */}
          <View
            style={[
              styles.searchBox,
              {
                backgroundColor: colors.glassSurface,
                borderColor: colors.glassBorder,
              },
            ]}
          >
            <AppIcon name="Search" size={18} color={colors.textTertiary} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search programs, clubs, or habits..."
              placeholderTextColor={colors.inputPlaceholder}
              style={[
                styles.searchInput,
                { color: colors.textPrimary, fontFamily: fonts.regular },
              ]}
              returnKeyType="search"
              autoCorrect={false}
            />
            {searchQuery ? (
              <Pressable
                onPress={() => setSearchQuery('')}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
              >
                <AppIcon name="X" size={16} color={colors.textTertiary} />
              </Pressable>
            ) : null}
          </View>

          {/* Category Filter Chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {filterChips.map(chip => {
              const isSelected = activeFilter === chip.key;
              return (
                <Pressable
                  key={chip.key}
                  onPress={() => setActiveFilter(chip.key)}
                  style={[
                    styles.filterChip,
                    {
                      backgroundColor: isSelected
                        ? colors.primary
                        : colors.glassSurface,
                      borderColor: isSelected
                        ? colors.primary
                        : colors.glassBorder,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                >
                  <AppText
                    variant="caption"
                    bold
                    style={{
                      color: isSelected ? colors.white : colors.textPrimary,
                    }}
                  >
                    {chip.label}
                  </AppText>
                  <View
                    style={[
                      styles.filterCountBadge,
                      {
                        backgroundColor: isSelected
                          ? 'rgba(255,255,255,0.24)'
                          : colors.primaryLight,
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      bold
                      style={{
                        color: isSelected ? colors.white : colors.primary,
                      }}
                    >
                      {chip.count}
                    </AppText>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

          {!hasVisibleResults ? (
            <View
              style={[
                styles.noMatchCard,
                {
                  backgroundColor: colors.glassSurface,
                  borderColor: colors.glassBorder,
                },
              ]}
            >
              <AppIcon name="Compass" size={28} color={colors.primary} />
              <AppText variant="subtitle2" bold mt={spacing.xs}>
                No matches found
              </AppText>
              <AppText variant="caption" secondary center>
                Try another keyword or switch back to All categories.
              </AppText>
              <Pressable
                onPress={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                style={[
                  styles.clearFilterButton,
                  { backgroundColor: colors.primary },
                ]}
                accessibilityRole="button"
              >
                <AppText variant="buttonSm" color="white">
                  Reset Filters
                </AppText>
              </Pressable>
            </View>
          ) : (
            <>
              {showPrograms ? (
                <>
                  <SectionHeader
                    sectionTitle="Guided Fitness Programs"
                    customStyles={styles.sectionTitle}
                  />
                  <FlatList
                    data={filteredPrograms}
                    keyExtractor={program => program.id}
                    scrollEnabled={false}
                    renderItem={({ item: program }) => (
                      <ProgramCard
                        program={program}
                        openProgram={openProgram}
                      />
                    )}
                  />
                </>
              ) : null}

              {showClubs ? (
                <>
                  <SectionHeader
                    sectionTitle="Discover Clubs"
                    customStyles={styles.sectionTitle}
                  />
                  <FlatList
                    data={filteredClubs}
                    keyExtractor={club => club.id}
                    scrollEnabled={false}
                    renderItem={({ item: club }) => (
                      <DiscoverClubCard
                        club={club}
                        loading={joiningClubId === club.id}
                        onToggleJoin={handleToggleClub}
                      />
                    )}
                  />
                </>
              ) : null}

              {showHabits ? (
                <>
                  <SectionHeader
                    sectionTitle="Daily Quick Habits"
                    customStyles={styles.sectionTitle}
                  />
                  <FlatList
                    data={filteredHabits}
                    keyExtractor={habit => habit.id}
                    scrollEnabled={false}
                    renderItem={({ item: habit }) => (
                      <RecommandedCard
                        item={habit}
                        loading={completingHabitId === habit.id}
                        onComplete={handleCompleteHabit}
                      />
                    )}
                  />
                </>
              ) : null}
            </>
          )}
        </ScrollView>
      )}
    </View>
  );
};

export default DiscoverScreen;
