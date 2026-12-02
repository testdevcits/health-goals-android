import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppButton,
  AppCheckbox,
  AppHeader,
  AppText,
} from '../../../components';
import AppIcon from '../../../assets/appicon/AppIcon';
import type { ProfileScreenNavigation } from '../components/ProfileScreenLayout';
import { useTheme } from '../../../theme/useTheme';
import { createDeleteAccountStyles } from './styles.DeleteAccount';
import { deleteMyAccount } from '../../../services/profile';
import { apiErrorMessage } from '../../../services/api';
import { showAppConfirm } from '../../../utils/appConfirm';
import { showAppToast } from '../../../utils/appToast';
import { useAppDispatch } from '../../../store/hooks';
import { clearProfile } from '../../../store/profileSlice';
import { clearNotifications } from '../../../store/notificationSlice';
import { clearWallet } from '../../../store/walletSlice';
import { clearActivity } from '../../../store/activitySlice';
import { navigationRef } from '../../../navigations/AppNavigation';

const DELETION_REASONS = [
  'No longer using Vitality',
  'Privacy or data concerns',
  'Too many notifications',
  'Created another account',
  'Other',
];

const DATA_ITEMS = [
  'Your profile, email, and authentication credentials will be permanently deleted.',
  'All synced health metrics, daily steps, and workout history will be erased.',
  'Your community challenge progress, group memberships, and messages will be removed.',
  'Any remaining wallet coins and unredeemed rewards will be forfeited.',
];

const DeleteAccountScreen: React.FC<{
  navigation: ProfileScreenNavigation;
}> = ({ navigation }) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createDeleteAccountStyles(theme), [theme]);
  const dispatch = useAppDispatch();

  const [selectedReason, setSelectedReason] = useState<string>('');
  const [acknowledged, setAcknowledged] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const performAccountDeletion = async () => {
    setDeleting(true);
    try {
      await deleteMyAccount(selectedReason || undefined);
      dispatch(clearProfile());
      dispatch(clearNotifications());
      dispatch(clearWallet());
      dispatch(clearActivity());
      showAppToast(
        'success',
        'Account deleted',
        'Your account and personal data have been permanently deleted.',
      );
      navigationRef.resetRoot({ index: 0, routes: [{ name: 'Login' }] });
    } catch (error) {
      showAppToast('error', 'Could not delete account', apiErrorMessage(error));
    } finally {
      setDeleting(false);
    }
  };

  const handleDeletePress = () => {
    if (deleting) return;
    if (!acknowledged) {
      showAppToast(
        'warning',
        'Confirmation required',
        'Please confirm that you understand this action is permanent.',
      );
      return;
    }

    showAppConfirm({
      title: 'Delete Account?',
      message:
        'Are you sure you want to permanently delete your account? All your profile, health, and reward data will be erased and cannot be recovered.',
      buttons: [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Account',
          style: 'destructive',
          onPress: () => {
            void performAccountDeletion();
          },
        },
      ],
    });
  };

  return (
    <View style={styles.container}>
      <AppHeader
        title="Delete Account"
        subtitle="Permanently remove your account"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Warning & Data Deletion Disclosure */}
        <View
          style={[styles.warningCard, { borderColor: `${colors.error}55` }]}
        >
          <View style={styles.warningHeader}>
            <View style={styles.iconCircle}>
              <AppIcon name="Trash2" size={22} color={colors.error} />
            </View>
            <View style={styles.warningTitleWrap}>
              <AppText variant="subtitle1" bold>
                Permanent Account Deletion
              </AppText>
              <AppText variant="caption" secondary>
                This action is immediate and cannot be undone.
              </AppText>
            </View>
          </View>

          <View style={styles.bulletList}>
            {DATA_ITEMS.map(item => (
              <View key={item} style={styles.bulletRow}>
                <View style={styles.bulletDot} />
                <AppText variant="body2" secondary style={styles.bulletText}>
                  {item}
                </AppText>
              </View>
            ))}
          </View>
        </View>

        {/* Reason Selector */}
        <View style={styles.card}>
          <AppText variant="subtitle2" bold>
            Why are you leaving? (Optional)
          </AppText>
          {DELETION_REASONS.map(reason => {
            const selected = selectedReason === reason;
            return (
              <Pressable
                key={reason}
                onPress={() => setSelectedReason(selected ? '' : reason)}
                style={[
                  styles.reasonRow,
                  {
                    backgroundColor: selected
                      ? colors.glassSurfaceStrong
                      : 'transparent',
                    borderColor: selected ? colors.primary : colors.glassBorder,
                  },
                ]}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
              >
                <AppText variant="body2">{reason}</AppText>
                <View
                  style={[
                    styles.radioOuter,
                    {
                      borderColor: selected
                        ? colors.primary
                        : colors.textTertiary,
                    },
                  ]}
                >
                  {selected ? (
                    <View
                      style={[
                        styles.radioInner,
                        { backgroundColor: colors.primary },
                      ]}
                    />
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Policy Note & Acknowledgment */}
        <View style={styles.card}>
          <AppText variant="caption" secondary style={styles.policyNote}>
            Note: Minimal anonymized audit or legal compliance logs may be
            retained only where required by applicable law, as described in our
            Privacy Policy.
          </AppText>
          <View style={styles.checkboxWrap}>
            <AppCheckbox
              checked={acknowledged}
              onChange={setAcknowledged}
              label="I understand that deleting my account is permanent and my data cannot be recovered."
            />
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Delete Button */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 16) + 84 },
        ]}
      >
        <AppButton
          title="Delete Account"
          onPress={handleDeletePress}
          loading={deleting}
          disabled={deleting}
          style={[
            styles.deleteButton,
            {
              backgroundColor: colors.error,
              opacity: acknowledged ? 1 : 0.6,
            },
          ]}
        />
      </View>
    </View>
  );
};

export default DeleteAccountScreen;
