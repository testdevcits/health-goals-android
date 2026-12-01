import {
  buildCompletionPayload,
  completeDiscoverHabit,
  completeDiscoverProgramDay,
  fetchDiscoverClubs,
  fetchDiscoverHome,
  fetchDiscoverProgramDetail,
  joinDiscoverClub,
  leaveDiscoverClub,
  startDiscoverProgram,
} from '../src/services/discover';
import { authenticatedRequest } from '../src/services/authenticatedApi';
import { readTodayHealthData } from '../src/services/healthConnect';
import { syncRecentHealthData } from '../src/services/healthSync';

jest.mock('../src/services/authenticatedApi', () => ({
  authenticatedRequest: jest.fn(),
}));
jest.mock('../src/services/healthConnect', () => ({
  readTodayHealthData: jest.fn(),
}));
jest.mock('../src/services/healthSync', () => ({
  syncRecentHealthData: jest.fn().mockResolvedValue({ synced: 1 }),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

test('fetchDiscoverHome calls /discover/home with optional filters', async () => {
  (authenticatedRequest as jest.Mock).mockResolvedValue({
    programs: [],
    publicGroups: [],
    quickHabits: [],
  });
  await fetchDiscoverHome({ city: 'Delhi', goal: 'lose_weight' });
  expect(authenticatedRequest).toHaveBeenCalledWith(
    'GET',
    '/discover/home?city=Delhi&goal=lose_weight',
  );
});

test('program detail, start, and day completion hit expected endpoints', async () => {
  (authenticatedRequest as jest.Mock).mockResolvedValue({});
  await fetchDiscoverProgramDetail('prog_couch_5k');
  expect(authenticatedRequest).toHaveBeenCalledWith(
    'GET',
    '/discover/programs/prog_couch_5k',
  );

  await startDiscoverProgram('prog_couch_5k', '2026-11-30');
  expect(authenticatedRequest).toHaveBeenCalledWith(
    'POST',
    '/discover/programs/prog_couch_5k/start',
    { startDate: '2026-11-30' },
  );

  await completeDiscoverProgramDay('prog_couch_5k', 1, {
    activityDate: '2026-11-30',
    source: 'health_connect',
    observedValue: 25,
    unit: 'minutes',
    idempotencyKey: 'k1',
  });
  expect(authenticatedRequest).toHaveBeenCalledWith(
    'POST',
    '/discover/programs/prog_couch_5k/days/1/complete',
    expect.objectContaining({ observedValue: 25, source: 'health_connect' }),
  );
});

test('discover clubs list, join, and leave hit /discover/clubs endpoints', async () => {
  (authenticatedRequest as jest.Mock).mockResolvedValue({ items: [] });
  await fetchDiscoverClubs({ category: 'city', city: 'Mumbai' });
  expect(authenticatedRequest).toHaveBeenCalledWith(
    'GET',
    '/discover/clubs?category=city&city=Mumbai',
  );

  await joinDiscoverClub('club_1');
  expect(authenticatedRequest).toHaveBeenCalledWith(
    'POST',
    '/discover/clubs/club_1/join',
    {},
  );

  await leaveDiscoverClub('club_1');
  expect(authenticatedRequest).toHaveBeenCalledWith(
    'POST',
    '/discover/clubs/club_1/leave',
    {},
  );
});

test('completeDiscoverHabit and buildCompletionPayload resolve Health Connect & manual metrics', async () => {
  (readTodayHealthData as jest.Mock).mockResolvedValue({
    status: 'ready',
    steps: 6200,
    distanceMeters: 4500,
    calories: 320,
    exerciseMinutes: 24,
  });

  const hcPayload = await buildCompletionPayload({
    taskKey: 'habit_walk',
    verificationType: 'health_connect',
    metricType: 'active_minutes',
    targetValue: 15,
    unit: 'minutes',
  });
  expect(syncRecentHealthData).toHaveBeenCalledWith({ force: true });
  expect(hcPayload.source).toBe('health_connect');
  expect(hcPayload.observedValue).toBe(24);

  const manualPayload = await buildCompletionPayload({
    taskKey: 'habit_hydration',
    verificationType: 'manual_check',
    metricType: 'hydration_liters',
    targetValue: 2.5,
    unit: 'liters',
  });
  expect(manualPayload.source).toBe('manual_check');
  expect(manualPayload.observedValue).toBeUndefined();

  (authenticatedRequest as jest.Mock).mockResolvedValue({
    habitId: 'habit_walk',
    completedToday: true,
    coinsCredited: 15,
  });
  await completeDiscoverHabit('habit_walk', hcPayload);
  expect(authenticatedRequest).toHaveBeenCalledWith(
    'POST',
    '/discover/habits/habit_walk/complete',
    hcPayload,
  );
});
