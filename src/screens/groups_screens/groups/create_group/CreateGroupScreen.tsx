import React, { useMemo, useRef, useState } from 'react';
import {
  DeviceEventEmitter,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppButton,
  AppHeader,
  AppInput,
  AppText,
  CustomSwitch,
} from '../../../../components';
import AppIcon from '../../../../assets/appicon/AppIcon';
import type { RootStackParamList } from '../../../../navigations/AppNavigation';
import { useTheme } from '../../../../theme/useTheme';
import { authenticatedRequest } from '../../../../services/authenticatedApi';
import { API_ENDPOINTS } from '../../../../constants';
import { apiErrorMessage } from '../../../../services/api';
import { showAppToast } from '../../../../utils/appToast';
import type { AppTheme } from '../../../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateGroup'>;

const GROUP_ICONS = ['🏃', '🚶', '🧘', '💪', '🚴', '🏋️', '🥗', '🏊'];

const CreateGroupScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(GROUP_ICONS[0]);
  const [isPrivate, setIsPrivate] = useState(true);
  const [groupNameError, setGroupNameError] = useState('');
  const [creating, setCreating] = useState(false);
  const inFlight = useRef(false);

  const validateGroupName = (name: string): boolean => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setGroupNameError('Group name is required');
      return false;
    }

    if (trimmedName.length < 3) {
      setGroupNameError('Group name must be at least 3 characters');
      return false;
    }

    if (trimmedName.length > 50) {
      setGroupNameError('Group name cannot exceed 50 characters');
      return false;
    }

    if (!/^[a-zA-Z0-9 ]+$/.test(trimmedName)) {
      setGroupNameError('Only letters, numbers, and spaces are allowed');
      return false;
    }

    setGroupNameError('');
    return true;
  };

  const handleSubmit = async () => {
    if (inFlight.current) return;
    if (!validateGroupName(groupName)) return;

    const trimmedName = groupName.trim();
    inFlight.current = true;
    setCreating(true);
    try {
      await authenticatedRequest('POST', API_ENDPOINTS.COMMUNITY.GROUPS, {
        name: trimmedName,
        description: groupDescription.trim() || undefined,
        emoji: selectedIcon,
        private: isPrivate,
      });
      DeviceEventEmitter.emit('COMMUNITY_GROUP_CREATED');
      showAppToast('success', 'Group created', 'Your community is ready.');
      navigation.goBack();
    } catch (error) {
      showAppToast('error', 'Could not create group', apiErrorMessage(error));
    } finally {
      inFlight.current = false;
      setCreating(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Create New Group"
        subtitle="Build your fitness accountability pod"
        onBackPress={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Group Details Card */}
          <View style={styles.card}>
            <AppInput
              label="Group Name"
              value={groupName}
              onChangeText={(text: string) => {
                setGroupName(text);
                if (groupNameError) {
                  validateGroupName(text);
                }
              }}
              placeholder="e.g. Lunchtime Walkers"
              maxLength={50}
              returnKeyType="next"
              error={groupNameError}
            />

            <AppInput
              label="Description (optional)"
              value={groupDescription}
              onChangeText={setGroupDescription}
              placeholder="What is this group about?"
              maxLength={240}
              multiline
              containerStyle={styles.lastInput}
            />
          </View>

          {/* Icon Picker Card */}
          <View style={styles.card}>
            <AppText variant="subtitle2" bold>
              Choose an Icon
            </AppText>
            <View style={styles.iconGrid}>
              {GROUP_ICONS.map(emoji => {
                const selected = selectedIcon === emoji;
                return (
                  <Pressable
                    key={emoji}
                    accessibilityRole="button"
                    accessibilityLabel={`Select ${emoji} group icon`}
                    accessibilityState={{ selected }}
                    onPress={() => setSelectedIcon(emoji)}
                    style={[
                      styles.iconOption,
                      {
                        backgroundColor: selected
                          ? colors.primaryLight
                          : colors.glassSurfaceStrong,
                        borderColor: selected
                          ? colors.primary
                          : colors.glassBorder,
                      },
                    ]}
                  >
                    <AppText style={styles.iconEmoji}>{emoji}</AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Privacy Card */}
          <View style={styles.card}>
            <View style={styles.privateRow}>
              <View
                style={[
                  styles.lockIcon,
                  { backgroundColor: colors.primaryLight },
                ]}
              >
                <AppIcon
                  name="LockKeyhole"
                  size={18}
                  color={colors.primary}
                />
              </View>

              <View style={styles.privateText}>
                <AppText variant="subtitle2" bold>
                  Private Group
                </AppText>
                <AppText variant="caption" secondary>
                  Only people with an invite can join
                </AppText>
              </View>

              <CustomSwitch value={isPrivate} onValueChange={setIsPrivate} />
            </View>

            <AppText variant="caption" secondary>
              Groups can have up to 10 members, including their creator.
            </AppText>
          </View>
        </ScrollView>

        <View
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <AppButton
            title="Create Group"
            onPress={handleSubmit}
            loading={creating}
            disabled={creating}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const createStyles = (theme: AppTheme) => {
  const { colors, spacing, radius } = theme;
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    keyboardView: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: spacing.base,
      paddingTop: spacing.sm,
      paddingBottom: spacing.xl,
      gap: spacing.md,
    },
    card: {
      borderRadius: radius.xl,
      borderWidth: 1,
      borderColor: colors.glassBorder,
      backgroundColor: colors.glassSurface,
      padding: spacing.base,
      gap: spacing.sm,
    },
    lastInput: {
      marginBottom: 0,
    },
    iconGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
      paddingTop: spacing.xs,
    },
    iconOption: {
      width: 48,
      height: 48,
      borderRadius: radius.lg,
      borderWidth: 1.5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconEmoji: {
      fontSize: 22,
    },
    privateRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm + 2,
    },
    lockIcon: {
      width: 38,
      height: 38,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    privateText: {
      flex: 1,
      gap: 2,
    },
    footer: {
      paddingHorizontal: spacing.base,
      paddingTop: spacing.sm,
    },
  });
};

export default CreateGroupScreen;
