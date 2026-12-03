import React, { useMemo, useState } from 'react';
import {
  Image,
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  Share,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../../theme/useTheme';
import {
  AppEmptyState,
  AppErrorView,
  AppHeader,
  AppLoader,
  AppText,
  ImageViewerModal,
  LogoutModal,
} from '../../../components';
import { spacing } from '../../../theme/spacing';
import createStyles from './styles.Profile';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../navigations/AppNavigation';
import useProfile from './useProfile';
import AppIcon from '../../../assets/appicon/AppIcon';

type ProfileNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const ProfileScreen: React.FC = () => {
  const { theme } = useTheme();
  const { colors } = theme;
  const styles = useMemo(() => createStyles(colors), [colors]);
  const insets = useSafeAreaInsets();

  const navigation = useNavigation<ProfileNavigationProp>();
  const [avatarViewerVisible, setAvatarViewerVisible] = useState(false);
  const {
    menuItems,
    user,
    points,
    streak,
    walletLoading,
    profileLoading,
    profileError,
    refreshProfile,
    modalVisible,
    setModalVisible,
    handleMenuPress,
    handleSignOut,
    name,
    profileImageUrl,
    weightKg,
    heightCm,
    age,
    initials,
  } = useProfile(navigation, colors);

  const aboutItems = useMemo(
    () => [
      {
        id: 'about',
        title: 'About Vitality',
        subtitle: 'App version & mission',
        icon: 'Info' as const,
        onPress: () => navigation.navigate('AboutVitality'),
      },
      {
        id: 'terms',
        title: 'Terms & Conditions',
        subtitle: 'Community & usage rules',
        icon: 'FileText' as const,
        onPress: () => navigation.navigate('CommunityGuidelines'),
      },
      {
        id: 'privacy-policy',
        title: 'Privacy Policy',
        subtitle: 'How your health data is protected',
        icon: 'LockKeyhole' as const,
        onPress: () => navigation.navigate('PrivacyPolicy'),
      },
      {
        id: 'contact',
        title: 'Contact Us',
        subtitle: 'Reach our support team',
        icon: 'Headphones' as const,
        onPress: () => navigation.navigate('HelpSupport'),
      },
      {
        id: 'share',
        title: 'Share the App',
        subtitle: 'Invite friends to Vitality',
        icon: 'Share2' as const,
        onPress: async () => {
          try {
            await Share.share({
              title: 'Vitality',
              message:
                'Join me on Vitality to track your daily steps, workouts, and earn rewards! Download now: https://vitality.app',
            });
          } catch {
            // User cancelled share
          }
        },
      },
    ],
    [navigation],
  );

  return (
    <View style={[styles.container, { backgroundColor: 'transparent' }]}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.surface}
      />

      <AppHeader
        title="Profile"
        subtitle="Your account, rewards, and settings"
        isBack={false}
        showNotifications={false}
        showProfile={false}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
      >
        {!user && profileLoading ? (
          <AppLoader message="Loading your profile…" />
        ) : !user && profileError ? (
          <AppErrorView message={profileError} onRefresh={refreshProfile} />
        ) : !user ? (
          <AppEmptyState
            title="Profile unavailable"
            description="Sign in again to view your account details."
          />
        ) : (
          <>
            {/* Profile Hero Card */}
            <View style={styles.profileHeroCard}>
              <View>
                <Pressable
                  onPress={() =>
                    profileImageUrl
                      ? setAvatarViewerVisible(true)
                      : navigation.navigate('EditProfile')
                  }
                  accessibilityRole="button"
                  accessibilityLabel={
                    profileImageUrl ? 'View profile photo' : 'Edit profile'
                  }
                >
                  <LinearGradient
                    colors={[colors.gradientStart, colors.gradientMid]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatarRing}
                  >
                    <View style={styles.largeAvatar}>
                      {profileImageUrl ? (
                        <Image
                          source={{ uri: profileImageUrl }}
                          style={styles.avatarImage}
                        />
                      ) : (
                        <AppText variant="h1" bold color="primary">
                          {initials}
                        </AppText>
                      )}
                    </View>
                  </LinearGradient>
                </Pressable>
                <Pressable
                  onPress={() => navigation.navigate('EditProfile')}
                  style={styles.editIconContainer}
                  hitSlop={6}
                  accessibilityRole="button"
                  accessibilityLabel="Edit profile"
                >
                  <AppIcon name="Pencil" size={13} color={colors.white} />
                </Pressable>
              </View>

              <AppText variant="h3" bold center mt={spacing.md}>
                {name || 'Your profile'}
              </AppText>
              {user?.email ? (
                <AppText variant="caption" secondary center mt={2}>
                  {user.email}
                </AppText>
              ) : null}

              <View style={styles.bodyMetricsRow}>
                {[
                  {
                    value: weightKg !== null ? `${weightKg}` : '—',
                    unit: weightKg !== null ? ' kg' : '',
                    label: 'Weight',
                  },
                  {
                    value: heightCm !== null ? `${heightCm}` : '—',
                    unit: heightCm !== null ? ' cm' : '',
                    label: 'Height',
                  },
                  {
                    value: age !== null ? `${age}` : '—',
                    unit: '',
                    label: 'Age',
                  },
                ].map((metric, index) => (
                  <React.Fragment key={metric.label}>
                    {index > 0 && (
                      <View
                        style={[
                          styles.bodyMetricDivider,
                          { backgroundColor: colors.glassBorder },
                        ]}
                      />
                    )}
                    <View style={styles.bodyMetricItem}>
                      <View style={styles.bodyMetricValueRow}>
                        <AppText variant="h3" bold>
                          {metric.value}
                        </AppText>
                        {metric.unit ? (
                          <AppText variant="body2" secondary>
                            {metric.unit}
                          </AppText>
                        ) : null}
                      </View>
                      <AppText variant="caption" secondary>
                        {metric.label}
                      </AppText>
                    </View>
                  </React.Fragment>
                ))}
              </View>
            </View>

            {/* Quick Stats Strip */}
            <View style={styles.quickPillsRow}>
              <View style={styles.quickPill}>
                <View
                  style={[
                    styles.quickPillIcon,
                    { backgroundColor: colors.warningLight },
                  ]}
                >
                  <AppIcon name="Trophy" size={17} color={colors.warning} />
                </View>
                <View>
                  <AppText variant="subtitle2" bold>
                    {streak} {streak === 1 ? 'Day' : 'Days'}
                  </AppText>
                  <AppText variant="caption" secondary>
                    Active streak
                  </AppText>
                </View>
              </View>

              <Pressable
                onPress={() => navigation.navigate('Rewards')}
                style={({ pressed }) => [
                  styles.quickPill,
                  pressed && { backgroundColor: colors.glassSurfaceStrong },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Open rewards"
              >
                <View
                  style={[
                    styles.quickPillIcon,
                    { backgroundColor: colors.primaryLight },
                  ]}
                >
                  <AppIcon name="HeartPulse" size={17} color={colors.primary} />
                </View>
                <View>
                  <AppText variant="subtitle2" bold color="primary">
                    {walletLoading ? '…' : points.toLocaleString()}
                  </AppText>
                  <AppText variant="caption" secondary>
                    Available pts
                  </AppText>
                </View>
              </Pressable>
            </View>

            {/* Account menu */}
            <AppText variant="subtitle2" bold style={styles.sectionTitle}>
              Account
            </AppText>

            <View style={styles.menuCard}>
              {menuItems.map((item, index) => (
                <Pressable
                  key={item?.id}
                  onPress={() => handleMenuPress(item?.id)}
                  style={({ pressed }) => [
                    styles.menuRow,
                    pressed && { backgroundColor: colors.glassSurfaceStrong },
                    index !== menuItems.length - 1 && {
                      borderBottomColor: colors.glassBorder,
                      borderBottomWidth: StyleSheet.hairlineWidth,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={item?.title}
                >
                  <View
                    style={[
                      styles.menuIconContainer,
                      { backgroundColor: colors.primaryLight },
                    ]}
                  >
                    {item?.icon}
                  </View>

                  <View style={styles.menuTextWrap}>
                    <AppText variant="subtitle2" bold>
                      {item?.title}
                    </AppText>
                    <AppText variant="caption" secondary numberOfLines={1}>
                      {item?.subtitle}
                    </AppText>
                  </View>

                  <AppIcon
                    name="ChevronRight"
                    size={17}
                    color={colors.textTertiary}
                  />
                </Pressable>
              ))}
            </View>

            {/* About the App */}
            <AppText variant="subtitle2" bold style={styles.sectionTitle}>
              About the App
            </AppText>

            <View style={styles.menuCard}>
              {aboutItems.map((item, index) => (
                <Pressable
                  key={item?.id}
                  onPress={item?.onPress}
                  style={({ pressed }) => [
                    styles.menuRow,
                    pressed && { backgroundColor: colors.glassSurfaceStrong },
                    index !== aboutItems.length - 1 && {
                      borderBottomColor: colors.glassBorder,
                      borderBottomWidth: StyleSheet.hairlineWidth,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={item?.title}
                >
                  <View
                    style={[
                      styles.menuIconContainer,
                      { backgroundColor: colors.primaryLight },
                    ]}
                  >
                    <AppIcon
                      name={item?.icon}
                      size={18}
                      color={colors.primary}
                    />
                  </View>

                  <View style={styles.menuTextWrap}>
                    <AppText variant="subtitle2" bold>
                      {item?.title}
                    </AppText>
                    <AppText variant="caption" secondary numberOfLines={1}>
                      {item?.subtitle}
                    </AppText>
                  </View>

                  <AppIcon
                    name="ChevronRight"
                    size={17}
                    color={colors.textTertiary}
                  />
                </Pressable>
              ))}
            </View>

            {/* Session & Account Actions */}
            <AppText variant="subtitle2" bold style={styles.sectionTitle}>
              Session
            </AppText>

            <View style={styles.menuCard}>
              <Pressable
                onPress={() => setModalVisible(true)}
                style={({ pressed }) => [
                  styles.menuRow,
                  pressed && { backgroundColor: colors.glassSurfaceStrong },
                  {
                    borderBottomColor: colors.glassBorder,
                    borderBottomWidth: StyleSheet.hairlineWidth,
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Sign Out"
              >
                <View
                  style={[
                    styles.menuIconContainer,
                    { backgroundColor: colors.primaryLight },
                  ]}
                >
                  <AppIcon name="LogOut" size={18} color={colors.primary} />
                </View>

                <View style={styles.menuTextWrap}>
                  <AppText variant="subtitle2" bold>
                    Sign Out
                  </AppText>
                  <AppText variant="caption" secondary>
                    Sign out of this device
                  </AppText>
                </View>

                <AppIcon
                  name="ChevronRight"
                  size={17}
                  color={colors.textTertiary}
                />
              </Pressable>

              <Pressable
                onPress={() => navigation.navigate('DeleteAccount')}
                style={({ pressed }) => [
                  styles.menuRow,
                  pressed && { backgroundColor: colors.glassSurfaceStrong },
                ]}
                accessibilityRole="button"
                accessibilityLabel="Delete Account"
              >
                <View
                  style={[
                    styles.menuIconContainer,
                    { backgroundColor: colors.errorLight },
                  ]}
                >
                  <AppIcon name="Trash2" size={18} color={colors.error} />
                </View>

                <View style={styles.menuTextWrap}>
                  <AppText
                    variant="subtitle2"
                    bold
                    style={{ color: colors.error }}
                  >
                    Delete Account
                  </AppText>
                  <AppText variant="caption" secondary>
                    Permanently erase your account & data
                  </AppText>
                </View>

                <AppIcon
                  name="ChevronRight"
                  size={17}
                  color={colors.textTertiary}
                />
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
      {modalVisible && (
        <LogoutModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onSignOut={handleSignOut}
        />
      )}
      <ImageViewerModal
        visible={avatarViewerVisible}
        imageUrl={profileImageUrl}
        title={name || 'Profile Photo'}
        onClose={() => setAvatarViewerVisible(false)}
      />
    </View>
  );
};

export default ProfileScreen;
