import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { authenticatedRequest } from '../services/authenticatedApi';
import { API_ENDPOINTS } from '../constants';
import { apiErrorMessage } from '../services/api';

export type NotificationItem = {
  id: string;
  type: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
};

type NotificationPageResponse = {
  items?: NotificationItem[];
  unread?: number;
  page?: number;
  limit?: number;
  hasMore?: boolean;
  pagination?: {
    page?: number;
    limit?: number;
    hasMore?: boolean;
  };
};

export type NotificationState = {
  items: NotificationItem[];
  unreadCount: number;
  page: number;
  limit: number;
  hasMore: boolean;
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  lastFetchedAt: number | null;
};

const DEFAULT_NOTIFICATIONS_LIMIT = 20;

const initialState: NotificationState = {
  items: [],
  unreadCount: 0,
  page: 1,
  limit: DEFAULT_NOTIFICATIONS_LIMIT,
  hasMore: false,
  loading: false,
  loadingMore: false,
  error: null,
  lastFetchedAt: null,
};

// ── Async Thunks ────────────────────────────────────────────────────────────

export const fetchNotifications = createAsyncThunk<
  {
    items: NotificationItem[];
    unreadCount: number;
    page: number;
    limit: number;
    hasMore: boolean;
  },
  { force?: boolean; page?: number; limit?: number } | void,
  { state: { notifications: NotificationState }; rejectValue: string }
>('notifications/fetch', async (params, { getState, rejectWithValue }) => {
  const {
    lastFetchedAt,
    items,
    limit: currentLimit,
    hasMore,
  } = getState().notifications;
  const page = Math.max(1, params?.page ?? 1);
  const limit = Math.max(
    1,
    params?.limit ?? currentLimit ?? DEFAULT_NOTIFICATIONS_LIMIT,
  );
  const now = Date.now();
  const CACHE_TTL_MS = 60 * 1000; // 1 minute cache TTL

  // If not forced and recently fetched page 1 (within 1 min), return current state
  if (
    page === 1 &&
    !params?.force &&
    lastFetchedAt &&
    now - lastFetchedAt < CACHE_TTL_MS &&
    items.length > 0
  ) {
    const unreadCount = items.filter(item => !item?.read).length;
    return { items, unreadCount, page: 1, limit, hasMore };
  }

  try {
    const result = await authenticatedRequest<NotificationPageResponse>(
      'GET',
      API_ENDPOINTS.NOTIFICATIONS.LIST(page, limit),
    );
    const fetchedItems = result.items || [];
    const unreadCount =
      result.unread ?? fetchedItems.filter(item => !item?.read).length;
    const nextHasMore =
      result.hasMore ??
      result.pagination?.hasMore ??
      fetchedItems.length >= limit;
    return {
      items: fetchedItems,
      unreadCount,
      page: result.page ?? result.pagination?.page ?? page,
      limit: result.limit ?? result.pagination?.limit ?? limit,
      hasMore: nextHasMore,
    };
  } catch (error) {
    return rejectWithValue(apiErrorMessage(error));
  }
});

export const markNotificationAsRead = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('notifications/markAsRead', async (id, { rejectWithValue }) => {
  try {
    await authenticatedRequest(
      'PATCH',
      API_ENDPOINTS.NOTIFICATIONS.MARK_READ(id),
    );
    return id;
  } catch (error) {
    return rejectWithValue(apiErrorMessage(error));
  }
});

export const markAllNotificationsAsRead = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>('notifications/markAllAsRead', async (_, { rejectWithValue }) => {
  try {
    await authenticatedRequest(
      'PATCH',
      API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ,
    );
  } catch (error) {
    return rejectWithValue(apiErrorMessage(error));
  }
});

// ── Slice ───────────────────────────────────────────────────────────────────

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNotifications(
      state,
      action: PayloadAction<{
        items: NotificationItem[];
        unreadCount?: number;
      }>,
    ) {
      state.items = action.payload.items;
      state.unreadCount =
        action.payload.unreadCount ??
        action.payload.items.filter(item => !item?.read).length;
      state.lastFetchedAt = Date.now();
      state.error = null;
    },
    setUnreadCount(state, action: PayloadAction<number>) {
      state.unreadCount = action.payload;
    },
    decrementUnreadCount(state) {
      state.unreadCount = Math.max(0, state.unreadCount - 1);
    },
    clearNotifications(state) {
      state.items = [];
      state.unreadCount = 0;
      state.page = 1;
      state.hasMore = false;
      state.loadingMore = false;
      state.lastFetchedAt = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    // fetchNotifications
    builder.addCase(fetchNotifications.pending, (state, action) => {
      const requestedPage = action.meta.arg?.page ?? 1;
      if (requestedPage > 1) {
        state.loadingMore = true;
      } else {
        state.loading = true;
      }
      state.error = null;
    });
    builder.addCase(fetchNotifications.fulfilled, (state, action) => {
      state.loading = false;
      state.loadingMore = false;
      const { items, unreadCount, page, limit, hasMore } = action.payload;
      if (page > 1) {
        const existingIds = new Set(state.items.map(item => item?.id));
        const nextItems = items.filter(item => !existingIds.has(item?.id));
        state.items = [...state.items, ...nextItems];
      } else {
        state.items = items;
      }
      state.page = page;
      state.limit = limit;
      state.hasMore = hasMore;
      state.unreadCount = unreadCount;
      state.lastFetchedAt = Date.now();
      state.error = null;
    });
    builder.addCase(fetchNotifications.rejected, (state, action) => {
      state.loading = false;
      state.loadingMore = false;
      state.error = action.payload ?? 'Failed to fetch notifications';
    });

    // markNotificationAsRead
    builder.addCase(markNotificationAsRead.fulfilled, (state, action) => {
      const targetId = action.payload;
      const item = state.items.find(i => i.id === targetId);
      if (item && !item?.read) {
        item.read = true;
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      }
    });

    // markAllNotificationsAsRead
    builder.addCase(markAllNotificationsAsRead.fulfilled, state => {
      state.items.forEach(item => {
        item.read = true;
      });
      state.unreadCount = 0;
    });
  },
});

export const {
  setNotifications,
  setUnreadCount,
  decrementUnreadCount,
  clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer;
