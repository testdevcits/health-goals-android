import {
  readActiveMinutesHistory,
  readSleepHistory,
  readStepsHistory,
  readTodayHealthData,
} from '../src/services/healthConnect';
import {
  aggregateRecord,
  aggregateGroupByDuration,
  getGrantedPermissions,
  readRecords,
} from 'react-native-health-connect';
import { istDateKey, recentIstDates } from '../src/utils/healthDates';
jest.mock('react-native', () => ({ Platform: { OS: 'android' } }));
jest.mock('react-native-health-connect', () => ({
  ExerciseType: {},
  getSdkStatus: jest.fn().mockResolvedValue(3),
  initialize: jest.fn().mockResolvedValue(true),
  SdkAvailabilityStatus: {
    SDK_UNAVAILABLE: 1,
    SDK_UNAVAILABLE_PROVIDER_UPDATE_REQUIRED: 2,
  },
  aggregateRecord: jest.fn(),
  aggregateGroupByDuration: jest.fn(),
  getGrantedPermissions: jest.fn(),
  readRecords: jest.fn(),
}));
beforeEach(() => {
  jest.clearAllMocks();
  (getGrantedPermissions as jest.Mock).mockResolvedValue(
    [
      'Steps',
      'Distance',
      'TotalCaloriesBurned',
      'ExerciseSession',
      'SleepSession',
    ].map(recordType => ({ recordType, accessType: 'read' })),
  );
  (readRecords as jest.Mock).mockResolvedValue({ records: [] });
  (aggregateGroupByDuration as jest.Mock).mockResolvedValue([]);
});
test('a failed dashboard metric does not discard successful readings', async () => {
  (aggregateRecord as jest.Mock).mockImplementation(async ({ recordType }) => {
    if (recordType === 'Distance') throw new Error('unavailable');
    return {
      COUNT_TOTAL: 743,
      ENERGY_TOTAL: { inKilocalories: 500 },
      EXERCISE_DURATION_TOTAL: { inSeconds: 600 },
    };
  });
  const data = await readTodayHealthData();
  expect(data.steps).toBe(743);
  expect(data.calories).toBe(500);
  expect(data.distanceMeters).toBeNull();
  expect(data.failedMetrics).toEqual(['Distance']);
});
test('today aggregate ends at the current time', async () => {
  const now = new Date('2026-12-02T14:04:52.592Z');
  jest.useFakeTimers().setSystemTime(now);
  (aggregateRecord as jest.Mock).mockResolvedValue({
    COUNT_TOTAL: 3951,
    DISTANCE: { inMeters: 1000 },
    ENERGY_TOTAL: { inKilocalories: 500 },
    EXERCISE_DURATION_TOTAL: { inSeconds: 600 },
  });

  try {
    await readTodayHealthData();
    expect(aggregateRecord).toHaveBeenCalledWith(
      expect.objectContaining({
        recordType: 'Steps',
        timeRangeFilter: {
          operator: 'between',
          startTime: '2026-12-01T18:30:00.000Z',
          endTime: now.toISOString(),
        },
      }),
    );
  } finally {
    jest.useRealTimers();
  }
});
test('workout lists read every page and hourly buckets stay in IST', async () => {
  (aggregateRecord as jest.Mock).mockResolvedValue({
    COUNT_TOTAL: 100,
    DISTANCE: { inMeters: 1000 },
    ENERGY_TOTAL: { inKilocalories: 500 },
    EXERCISE_DURATION_TOTAL: { inSeconds: 600 },
  });
  (aggregateGroupByDuration as jest.Mock).mockResolvedValue([
    {
      startTime: '2024-01-01T18:30:00Z',
      result: {
        COUNT_TOTAL: 100,
        ENERGY_TOTAL: { inKilocalories: 5 },
        EXERCISE_DURATION_TOTAL: { inSeconds: 600 },
      },
    },
  ]);
  (readRecords as jest.Mock).mockImplementation(async (_type, options) => ({
    records: [
      {
        exerciseType: 999,
        startTime: '2024-01-01T18:30:00Z',
        endTime: '2024-01-01T18:40:00Z',
      },
    ],
    ...(options.pageToken ? {} : { pageToken: 'second' }),
  }));
  const data = await readTodayHealthData(true);
  expect(readRecords).toHaveBeenCalledTimes(2);
  expect(data.workouts).toHaveLength(2);
  expect(data.hourlySteps?.[0]).toBe(100);
  expect(data.hourlySteps?.[18]).toBe(0);
});
test('report date ranges change at IST midnight regardless of device timezone', () => {
  expect(istDateKey('2026-11-05T18:29:59Z')).toBe('2026-11-05');
  expect(istDateKey('2026-11-05T18:30:00Z')).toBe('2026-11-06');
  expect(recentIstDates(3, new Date('2026-11-05T18:30:00Z'))).toEqual([
    '2026-11-04',
    '2026-11-05',
    '2026-11-06',
  ]);
});
test('step history uses the selected inclusive date range', async () => {
  const history = await readStepsHistory(7, {
    from: new Date('2026-11-01T12:00:00+05:30'),
    to: new Date('2026-11-03T12:00:00+05:30'),
  });
  expect(history.map(item => item?.date)).toEqual([
    '2026-11-01',
    '2026-11-02',
    '2026-11-03',
  ]);
  expect(aggregateGroupByDuration).toHaveBeenCalledWith(
    expect.objectContaining({
      timeRangeFilter: {
        operator: 'between',
        startTime: '2026-10-31T18:30:00.000Z',
        endTime: '2026-11-03T18:30:00.000Z',
      },
    }),
  );
});

test('sleep history aggregates minutes correctly across dates', async () => {
  (aggregateGroupByDuration as jest.Mock).mockResolvedValue([
    {
      startTime: '2026-11-01T18:30:00.000Z',
      result: {
        SLEEP_DURATION_TOTAL: 28800, // 8 hours = 480 mins
      },
    },
  ]);
  const history = await readSleepHistory(3, {
    from: new Date('2026-11-01T12:00:00+05:30'),
    to: new Date('2026-11-03T12:00:00+05:30'),
  });
  expect(history).toHaveLength(3);
  expect(history[0]).toEqual({
    date: '2026-11-01',
    value: 0,
    count: 0,
    unit: 'minutes',
  });
  expect(history[1]).toEqual({
    date: '2026-11-02',
    value: 480,
    count: 0,
    unit: 'minutes',
  });
});

test('active minutes history aggregates exercise minutes correctly', async () => {
  (aggregateGroupByDuration as jest.Mock).mockResolvedValue([
    {
      startTime: '2026-11-02T04:30:00.000Z', // 10:00 AM IST on 2026-11-02
      result: {
        EXERCISE_DURATION_TOTAL: { inSeconds: 2700 }, // 45 mins
      },
    },
  ]);
  const history = await readActiveMinutesHistory(3, {
    from: new Date('2026-11-01T12:00:00+05:30'),
    to: new Date('2026-11-03T12:00:00+05:30'),
  });
  expect(history).toHaveLength(3);
  expect(history[1]).toEqual({
    date: '2026-11-02',
    value: 45,
    count: 0,
    unit: 'minutes',
  });
});

test('uses Health Connect combined step total when multiple origins exist', async () => {
  (aggregateRecord as jest.Mock).mockImplementation(
    async ({ recordType, dataOriginFilter }) => {
      if (recordType === 'Steps' && dataOriginFilter?.length) {
        return {
          COUNT_TOTAL: 3837,
          dataOrigins: dataOriginFilter,
        };
      }
      return {
        COUNT_TOTAL: 3951,
        dataOrigins: [
          'com.google.android.apps.fitness',
          'com.fitbit.FitbitMobile',
          'com.android.healthconnect.phone.abc123',
        ],
        DISTANCE: { inMeters: 1500 },
        ENERGY_TOTAL: { inKilocalories: 400 },
        EXERCISE_DURATION_TOTAL: { inSeconds: 600 },
      };
    },
  );

  const data = await readTodayHealthData();
  expect(data.steps).toBe(3951);
  expect(aggregateRecord).not.toHaveBeenCalledWith(
    expect.objectContaining({
      recordType: 'Steps',
      dataOriginFilter: ['com.android.healthconnect.phone.abc123'],
    }),
  );
});
