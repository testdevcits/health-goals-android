import { API_ENDPOINTS } from '../constants/endpoints';
import { authenticatedRequest } from './authenticatedApi';
import { readTodayHealthData } from './healthConnect';
import { syncRecentHealthData } from './healthSync';
import { istDateKey } from '../utils/healthDates';

export interface DiscoverEnrollment {
  isEnrolled: boolean;
  status: 'ACTIVE' | 'COMPLETED' | 'PAUSED' | string;
  currentDay: number;
  completedDays: number;
  startedAt?: string;
}

export interface DiscoverProgram {
  id: string;
  slug?: string;
  emoji?: string;
  title: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  color?: string;
  durationDays: number;
  dailyMinutes?: number;
  dailyLabel?: string;
  level: string;
  goalTag?: string;
  rewardCoinsTotal?: number;
  included?: string[];
  enrollment?: DiscoverEnrollment | null;
}

export type DiscoverDayStatus = 'LOCKED' | 'AVAILABLE' | 'COMPLETED';

export interface DiscoverProgramDay {
  dayNumber: number;
  title: string;
  description?: string;
  verificationType:
    | 'health_connect'
    | 'health_connect_workout'
    | 'manual_check'
    | string;
  metricType: string;
  targetValue: number;
  unit: string;
  rewardCoins: number;
  status: DiscoverDayStatus;
  completedAt?: string | null;
  activityDate?: string | null;
}

export interface DiscoverProgramDetail extends DiscoverProgram {
  days: DiscoverProgramDay[];
}

export interface DiscoverClub {
  id: string;
  name: string;
  description: string;
  category: 'city' | 'goal' | string;
  city?: string | null;
  goalTag?: string;
  memberCount: number;
  isFeatured?: boolean;
  isJoined: boolean;
  weeklyStepsAvg?: number;
  imageUrl?: string;
}

export interface DiscoverQuickHabit {
  id: string;
  emoji?: string;
  title: string;
  subtitle?: string;
  tag?: string;
  durationMinutes?: number;
  verificationType:
    | 'health_connect'
    | 'health_connect_workout'
    | 'manual_check'
    | string;
  metricType: string;
  targetValue: number;
  unit: string;
  rewardCoins: number;
  completedToday: boolean;
}

export interface DiscoverHomeResponse {
  programs: DiscoverProgram[];
  publicGroups: DiscoverClub[];
  clubs?: DiscoverClub[];
  quickHabits: DiscoverQuickHabit[];
}

export interface CompleteTaskPayload {
  activityDate: string;
  source: 'health_connect' | 'manual_check';
  observedValue?: number;
  unit: string;
  healthRecordIds?: string[];
  idempotencyKey: string;
}

export interface CompleteProgramDayResponse {
  programId: string;
  dayNumber: number;
  status: string;
  coinsCredited: number;
  walletBalance?: number;
  nextDay?: number | null;
  programCompleted?: boolean;
  duplicate?: boolean;
}

export interface CompleteHabitResponse {
  habitId: string;
  activityDate: string;
  completedToday: boolean;
  coinsCredited: number;
  walletBalance?: number;
  duplicate?: boolean;
}

export async function fetchDiscoverHome(params?: {
  city?: string;
  goal?: string;
}): Promise<DiscoverHomeResponse> {
  const query = new URLSearchParams();
  if (params?.city) query.set('city', params.city);
  if (params?.goal) query.set('goal', params.goal);
  const qs = query.toString();
  const path = qs
    ? `${API_ENDPOINTS.DISCOVER.HOME}?${qs}`
    : API_ENDPOINTS.DISCOVER.HOME;
  return authenticatedRequest<DiscoverHomeResponse>('GET', path);
}

export async function fetchDiscoverPrograms(): Promise<DiscoverProgram[]> {
  const data = await authenticatedRequest<
    | DiscoverProgram[]
    | { items?: DiscoverProgram[]; programs?: DiscoverProgram[] }
  >('GET', API_ENDPOINTS.DISCOVER.PROGRAMS);
  if (Array.isArray(data)) return data;
  return data.programs || data.items || [];
}

export async function fetchDiscoverProgramDetail(
  programId: string,
): Promise<DiscoverProgramDetail> {
  return authenticatedRequest<DiscoverProgramDetail>(
    'GET',
    API_ENDPOINTS.DISCOVER.PROGRAM_DETAIL(programId),
  );
}

export async function startDiscoverProgram(
  programId: string,
  startDate = istDateKey(new Date()),
) {
  return authenticatedRequest<{
    enrollmentId: string;
    programId: string;
    status: string;
    currentDay: number;
  }>('POST', API_ENDPOINTS.DISCOVER.START_PROGRAM(programId), { startDate });
}

export async function completeDiscoverProgramDay(
  programId: string,
  dayNumber: number,
  payload: CompleteTaskPayload,
): Promise<CompleteProgramDayResponse> {
  return authenticatedRequest<CompleteProgramDayResponse>(
    'POST',
    API_ENDPOINTS.DISCOVER.COMPLETE_PROGRAM_DAY(programId, dayNumber),
    payload,
  );
}

export async function fetchDiscoverClubs(params?: {
  category?: string;
  city?: string;
  goalTag?: string;
  q?: string;
  page?: number;
  limit?: number;
}): Promise<{ items: DiscoverClub[]; hasMore?: boolean }> {
  const query = new URLSearchParams();
  if (params?.category) query.set('category', params.category);
  if (params?.city) query.set('city', params.city);
  if (params?.goalTag) query.set('goalTag', params.goalTag);
  if (params?.q) query.set('q', params.q);
  if (params?.page) query.set('page', String(params.page));
  if (params?.limit) query.set('limit', String(params.limit));
  const qs = query.toString();
  const path = qs
    ? `${API_ENDPOINTS.DISCOVER.CLUBS}?${qs}`
    : API_ENDPOINTS.DISCOVER.CLUBS;
  const data = await authenticatedRequest<
    | DiscoverClub[]
    | { items?: DiscoverClub[]; pagination?: { hasMore?: boolean } }
  >('GET', path);
  if (Array.isArray(data)) return { items: data, hasMore: false };
  return {
    items: data.items || [],
    hasMore: Boolean(data.pagination?.hasMore),
  };
}

export async function joinDiscoverClub(clubId: string) {
  return authenticatedRequest<{
    clubId: string;
    isJoined: boolean;
    memberCount: number;
  }>('POST', API_ENDPOINTS.DISCOVER.JOIN_CLUB(clubId), {});
}

export async function leaveDiscoverClub(clubId: string) {
  return authenticatedRequest<{
    clubId: string;
    isJoined: boolean;
    memberCount: number;
  }>('POST', API_ENDPOINTS.DISCOVER.LEAVE_CLUB(clubId), {});
}

export async function fetchDiscoverHabits(): Promise<DiscoverQuickHabit[]> {
  const data = await authenticatedRequest<
    | DiscoverQuickHabit[]
    | { items?: DiscoverQuickHabit[]; habits?: DiscoverQuickHabit[] }
  >('GET', API_ENDPOINTS.DISCOVER.HABITS);
  if (Array.isArray(data)) return data;
  return data.habits || data.items || [];
}

export async function completeDiscoverHabit(
  habitId: string,
  payload: CompleteTaskPayload,
): Promise<CompleteHabitResponse> {
  return authenticatedRequest<CompleteHabitResponse>(
    'POST',
    API_ENDPOINTS.DISCOVER.COMPLETE_HABIT(habitId),
    payload,
  );
}

/**
 * Syncs recent Health Connect records (best-effort) and resolves the user's
 * observed value for a Discover task or quick habit.
 */
export async function buildCompletionPayload(params: {
  taskKey: string;
  verificationType: string;
  metricType: string;
  targetValue: number;
  unit: string;
}): Promise<CompleteTaskPayload> {
  const activityDate = istDateKey(new Date());
  const idempotencyKey = `${params.taskKey}_${activityDate}`;

  if (params.verificationType === 'manual_check') {
    return {
      activityDate,
      source: 'manual_check',
      unit: params.unit,
      idempotencyKey,
    };
  }

  await syncRecentHealthData({ force: true });
  const todayData = await readTodayHealthData(false).catch(() => null);
  const metric = params.metricType.toLowerCase();

  let observedValue: number | undefined;
  if (todayData?.status === 'ready') {
    if (metric.includes('step') && typeof todayData.steps === 'number') {
      observedValue = Math.round(todayData.steps);
    } else if (
      metric.includes('distance') &&
      typeof todayData.distanceMeters === 'number'
    ) {
      observedValue = Number((todayData.distanceMeters / 1000).toFixed(2));
    } else if (
      (metric.includes('minute') || metric.includes('workout')) &&
      typeof todayData.exerciseMinutes === 'number'
    ) {
      observedValue = Math.round(todayData.exerciseMinutes);
    }
  }

  return {
    activityDate,
    source: 'health_connect',
    ...(observedValue !== undefined ? { observedValue } : {}),
    unit: params.unit,
    idempotencyKey,
  };
}
