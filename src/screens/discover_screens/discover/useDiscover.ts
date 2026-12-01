import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  buildCompletionPayload,
  completeDiscoverHabit,
  completeDiscoverProgramDay,
  fetchDiscoverHome,
  fetchDiscoverProgramDetail,
  joinDiscoverClub,
  leaveDiscoverClub,
  startDiscoverProgram,
  type DiscoverClub,
  type DiscoverProgram,
  type DiscoverProgramDay,
  type DiscoverProgramDetail,
  type DiscoverQuickHabit,
} from '../../../services/discover';
import { apiErrorMessage } from '../../../services/api';
import { showAppToast } from '../../../utils/appToast';
import { useAppDispatch } from '../../../store/hooks';
import { getWalletData } from '../../../store/walletSlice';

export default function useDiscover() {
  const dispatch = useAppDispatch();
  const [programs, setPrograms] = useState<DiscoverProgram[]>([]);
  const [clubs, setClubs] = useState<DiscoverClub[]>([]);
  const [habits, setHabits] = useState<DiscoverQuickHabit[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedProgram, setSelectedProgram] =
    useState<DiscoverProgramDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [startingProgramId, setStartingProgramId] = useState<string | null>(
    null,
  );
  const [completingDayKey, setCompletingDayKey] = useState<string | null>(null);
  const [joiningClubId, setJoiningClubId] = useState<string | null>(null);
  const [completingHabitId, setCompletingHabitId] = useState<string | null>(
    null,
  );

  const loadDiscover = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(prev => (prev ? true : false));
    }
    setError(null);

    try {
      const feed = await fetchDiscoverHome();
      setPrograms(feed.programs || []);
      setClubs(feed.clubs || feed.publicGroups || []);
      setHabits(feed.quickHabits || []);
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadDiscover(false);
    }, [loadDiscover]),
  );

  const openProgram = useCallback(async (program: DiscoverProgram) => {
    setSelectedProgram({ ...program, days: [] });
    setDetailLoading(true);
    try {
      const detail = await fetchDiscoverProgramDetail(program.id);
      setSelectedProgram(detail);
    } catch (err) {
      showAppToast(
        'error',
        'Could not load program details',
        apiErrorMessage(err),
      );
    } finally {
      setDetailLoading(false);
    }
  }, []);

  const handleStartProgram = useCallback(
    async (program: DiscoverProgram) => {
      setStartingProgramId(program.id);
      try {
        await startDiscoverProgram(program.id);
        showAppToast(
          'success',
          'Program started!',
          `You enrolled in ${program.title}.`,
        );
        const [detail] = await Promise.all([
          fetchDiscoverProgramDetail(program.id),
          loadDiscover(false),
        ]);
        setSelectedProgram(detail);
      } catch (err) {
        showAppToast(
          'error',
          'Could not start program',
          apiErrorMessage(err),
        );
      } finally {
        setStartingProgramId(null);
      }
    },
    [loadDiscover],
  );

  const handleCompleteProgramDay = useCallback(
    async (programId: string, day: DiscoverProgramDay) => {
      const key = `${programId}:${day.dayNumber}`;
      setCompletingDayKey(key);
      try {
        const payload = await buildCompletionPayload({
          taskKey: `prog_${programId}_day_${day.dayNumber}`,
          verificationType: day.verificationType,
          metricType: day.metricType,
          targetValue: day.targetValue,
          unit: day.unit,
        });

        if (
          payload.source === 'health_connect' &&
          typeof payload.observedValue === 'number' &&
          payload.observedValue < day.targetValue
        ) {
          showAppToast(
            'info',
            'Keep going!',
            `Current ${day.metricType}: ${payload.observedValue}/${day.targetValue} ${day.unit}. Sync Health Connect after completing.`,
          );
          return;
        }

        const result = await completeDiscoverProgramDay(
          programId,
          day.dayNumber,
          payload,
        );
        if (result.duplicate || result.coinsCredited === 0) {
          showAppToast(
            'info',
            `Day ${day.dayNumber} already completed`,
            'Your progress for today is already recorded.',
          );
        } else {
          showAppToast(
            'success',
            `Day ${day.dayNumber} Completed!`,
            `+${result.coinsCredited} Bonus Coins credited to your wallet.`,
          );
        }
        dispatch(getWalletData({ force: true }));
        const [detail] = await Promise.all([
          fetchDiscoverProgramDetail(programId),
          loadDiscover(false),
        ]);
        setSelectedProgram(detail);
      } catch (err) {
        showAppToast(
          'error',
          'Could not complete day',
          apiErrorMessage(err),
        );
      } finally {
        setCompletingDayKey(null);
      }
    },
    [dispatch, loadDiscover],
  );

  const handleToggleClub = useCallback(async (club: DiscoverClub) => {
    setJoiningClubId(club.id);
    try {
      const res = club.isJoined
        ? await leaveDiscoverClub(club.id)
        : await joinDiscoverClub(club.id);
      setClubs(prev =>
        prev.map(item =>
          item.id === club.id
            ? {
                ...item,
                isJoined: res.isJoined,
                memberCount: res.memberCount,
              }
            : item,
        ),
      );
      showAppToast(
        'success',
        res.isJoined ? `Joined ${club.name}` : `Left ${club.name}`,
      );
    } catch (err) {
      showAppToast('error', 'Club action failed', apiErrorMessage(err));
    } finally {
      setJoiningClubId(null);
    }
  }, []);

  const handleCompleteHabit = useCallback(
    async (habit: DiscoverQuickHabit) => {
      if (habit.completedToday) return;
      setCompletingHabitId(habit.id);
      try {
        const payload = await buildCompletionPayload({
          taskKey: `habit_${habit.id}`,
          verificationType: habit.verificationType,
          metricType: habit.metricType,
          targetValue: habit.targetValue,
          unit: habit.unit,
        });

        if (
          payload.source === 'health_connect' &&
          typeof payload.observedValue === 'number' &&
          payload.observedValue < habit.targetValue
        ) {
          showAppToast(
            'info',
            'Activity not yet reached',
            `Progress: ${payload.observedValue}/${habit.targetValue} ${habit.unit}.`,
          );
          return;
        }

        const res = await completeDiscoverHabit(habit.id, payload);
        setHabits(prev =>
          prev.map(item =>
            item.id === habit.id
              ? { ...item, completedToday: res.completedToday }
              : item,
          ),
        );
        dispatch(getWalletData({ force: true }));
        if (res.duplicate || res.coinsCredited === 0) {
          showAppToast(
            'info',
            `${habit.title} already completed`,
            'You already earned today’s reward for this habit.',
          );
        } else {
          showAppToast(
            'success',
            `${habit.title} completed!`,
            `+${res.coinsCredited} Bonus Coins credited to your wallet.`,
          );
        }
      } catch (err) {
        showAppToast(
          'error',
          'Could not complete habit',
          apiErrorMessage(err),
        );
      } finally {
        setCompletingHabitId(null);
      }
    },
    [dispatch],
  );

  return {
    programs,
    clubs,
    habits,
    loading,
    refreshing,
    error,
    refresh: () => loadDiscover(true),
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
  };
}
