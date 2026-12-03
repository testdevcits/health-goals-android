import { useCallback, useEffect, useRef, useState } from 'react';
import { DeviceEventEmitter } from 'react-native';
import { authenticatedRequest } from '../../../services/authenticatedApi';
import { API_ENDPOINTS } from '../../../constants';
import { apiErrorMessage } from '../../../services/api';
import { showAppToast } from '../../../utils/appToast';
import { useFocusEffect } from '@react-navigation/native';
import { FeedPost, Group } from './data';
export type GroupTab = 'My Groups' | 'Discover' | 'Feed';

const useGroups = () => {
  const [activeTab, setActiveTab] = useState<GroupTab>('My Groups');
  const [groups, setGroups] = useState<Group[]>([]);
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const lastFetchedRef = useRef<Record<string, number>>({});

  const refresh = useCallback(
    async (force = false) => {
      const now = Date.now();
      // Cache per activeTab for 15 seconds to prevent tab freezing
      if (
        !force &&
        lastFetchedRef.current[activeTab] &&
        now - lastFetchedRef.current[activeTab] < 15000
      ) {
        return;
      }
      lastFetchedRef.current[activeTab] = now;
      setLoading(true);
      setLoadError('');
      try {
        if (activeTab === 'Feed') {
          const feedResult = await authenticatedRequest<{ posts: FeedPost[] }>(
            'GET',
            API_ENDPOINTS.COMMUNITY.FEED,
          );
          setPosts(feedResult.posts || []);
        } else {
          const groupResult = await authenticatedRequest<{ groups: Group[] }>(
            'GET',
            activeTab === 'Discover'
              ? API_ENDPOINTS.COMMUNITY.DISCOVER_GROUPS
              : API_ENDPOINTS.COMMUNITY.GROUPS,
          );
          setGroups(groupResult.groups || []);
        }
      } catch (error) {
        const message = apiErrorMessage(error);
        setLoadError(message);
        showAppToast('error', 'Could not load community', message);
      } finally {
        setLoading(false);
      }
    },
    [activeTab],
  );
  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  useEffect(() => {
    const feedSub = DeviceEventEmitter.addListener(
      'COMMUNITY_FEED_POST_CREATED',
      () => {
        void refresh(true);
      },
    );
    const groupSub = DeviceEventEmitter.addListener(
      'COMMUNITY_GROUP_CREATED',
      () => {
        setActiveTab('My Groups');
        lastFetchedRef.current['My Groups'] = 0;
        void refresh(true);
      },
    );
    return () => {
      feedSub.remove();
      groupSub.remove();
    };
  }, [refresh]);

  const [createModalVisible, setCreateModalVisible] = useState(false);

  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('🏃');
  const [isPrivate, setIsPrivate] = useState(true);
  const [createLoading, setCreateLoading] = useState(false);
  const createInFlight = useRef(false);

  const resetCreateForm = () => {
    setGroupName('');
    setGroupDescription('');
    setSelectedIcon('🏃');
    setIsPrivate(true);
  };

  const handleCreateGroup = async () => {
    if (createInFlight.current) return;

    const name = groupName.trim();

    if (!name) {
      showAppToast(
        'warning',
        'Group name required',
        'Please enter a group name.',
      );
      return;
    }

    createInFlight.current = true;
    setCreateLoading(true);
    try {
      await authenticatedRequest('POST', API_ENDPOINTS.COMMUNITY.GROUPS, {
        name,
        description: groupDescription.trim() || undefined,
        emoji: selectedIcon,
        private: isPrivate,
      });
      const groupResult = await authenticatedRequest<{ groups: Group[] }>(
        'GET',
        API_ENDPOINTS.COMMUNITY.GROUPS,
      );
      setGroups(groupResult.groups || []);
      setCreateModalVisible(false);
      resetCreateForm();
      setActiveTab('My Groups');
      showAppToast('success', 'Group created', 'Your community is ready.');
    } catch (error) {
      showAppToast('error', 'Could not create group', apiErrorMessage(error));
    } finally {
      createInFlight.current = false;
      setCreateLoading(false);
    }
  };
  const joinGroup = async (groupId: string) => {
    try {
      await authenticatedRequest(
        'POST',
        API_ENDPOINTS.COMMUNITY.JOIN_GROUP(groupId),
      );
      await refresh();
      setActiveTab('My Groups');
      showAppToast('success', 'Group joined');
    } catch (error) {
      showAppToast('error', 'Could not join group', apiErrorMessage(error));
    }
  };
  return {
    activeTab,
    setActiveTab,
    groups,
    posts,
    loading,
    loadError,
    refresh,
    createModalVisible,
    setCreateModalVisible,
    groupName,
    setGroupName,
    groupDescription,
    setGroupDescription,
    selectedIcon,
    setSelectedIcon,
    isPrivate,
    setIsPrivate,
    createLoading,
    resetCreateForm,
    handleCreateGroup,
    joinGroup,
  };
};

export default useGroups;
