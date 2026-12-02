import React, { useMemo } from 'react';
import {
  Image,
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  Share,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '../../../theme/useTheme';
import { AppHeader, AppSettingsRow, AppText } from '../../../components';
import { spacing } from '../../../theme/spacing';
import createStyles from './styles.Profile';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../navigations/ProfileStack';
import {
  AppEmptyState,
  AppErrorView,
  AppLoader,
  LogoutModal,
} from '../../../components';
import useProfile from './useProfile';
import AppIcon from '../../../assets/appicon/AppIcon';

type ProfileNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const ProfileScreen: React.FC = () => {
  const { theme } = useTheme();
  const { colors } = theme;
  const styles = createStyles(colors);
  const insets = useSafeAreaInsets();

  const navigation = useNavigation<ProfileNavigationProp>();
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
        icon: 'Info' as const,
        onPress: () => navigation.navigate('AboutVitality'),
      },
      {
        id: 'terms',
        title: 'Terms & Conditions',
        icon: 'FileText' as const,
        onPress: () => navigation.navigate('CommunityGuidelines'),
      },
      {
        id: 'privacy-policy',
        title: 'Privacy Policy',
        icon: 'LockKeyhole' as const,
        onPress: () => navigation.navigate('PrivacyPolicy'),
      },
      {
        id: 'contact',
        title: 'Contact Us',
        icon: 'Headphones' as const,
        onPress: () => navigation.navigate('HelpSupport'),
      },
      {
        id: 'share',
        title: 'Share the App',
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
    <View
      style={[
        styles.container,
        { backgroundColor: colors.backgroundSecondary },
      ]}
    >
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.surface}
      />

      <AppHeader
        title="Profile"
        subtitle="Your account, rewards, and settings"
        isBack={true}
        showNotifications={false}
        showProfile={false}

      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + spacing.xl },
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
            {/* Profile information */}
            <View style={styles.profileSection}>
              <Pressable
                style={styles.largeAvatar}
                onPress={() => navigation.navigate('EditProfile')}
              >
                {profileImageUrl ? (
                  <Image
                    source={{ uri: profileImageUrl }}
                    style={styles.avatarImage}
                  />
                ) : (
                  <AppText variant="display" color="white">
                    {initials}
                  </AppText>
                )}
                <View style={styles.editIconContainer}>
                  <AppIcon name="Pencil" size={18} color={colors.surface} />
                </View>
              </Pressable>

              <AppText variant="h3" center mt={spacing.md}>
                {name || 'Your profile'}
              </AppText>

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
                          { backgroundColor: colors.border },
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

            {/* Rewards and activity summary */}
            {/* <View
              style={[styles.statsCard, { backgroundColor: colors.surface }]}
            >
              {[
                {
                  value: walletLoading ? '…' : points.toLocaleString(),
                  label: 'Points',
                },
                { value: streak?.toString(), label: 'Day Streak' },
                { value: '0', label: 'Badges' },
                { value: '0', label: 'Rank' },
              ].map((stat, index) => (
                <React.Fragment key={stat.label}>
                  {index > 0 && (
                    <View
                      style={[
                        styles.statDivider,
                        { backgroundColor: colors.border },
                      ]}
                    />
                  )}

                  <View style={styles.statItem}>
                    <AppText variant="subtitle1" bold center>
                      {stat.value}
                    </AppText>

                    <AppText variant="caption" secondary center>
                      {stat.label}
                    </AppText>
                  </View>
                </React.Fragment>
              ))}
            </View> */}

            {/* Account menu */}
            <AppText variant="subtitle1" bold style={styles.sectionTitle}>
              Account
            </AppText>

            <View
              style={[styles.menuCard, { backgroundColor: colors.surface }]}
            >
              {menuItems.map((item, index) => (
                <Pressable
                  key={item?.id}
                  onPress={() => handleMenuPress(item?.id)}
                  style={({ pressed }) => [
                    styles.menuRow,
                    pressed && { backgroundColor: colors.backgroundSecondary },
                    index !== menuItems.length - 1 && {
                      borderBottomColor: colors.divider,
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

                  <AppText variant="subtitle2" bold style={styles.menuTitle}>
                    {item?.title}
                  </AppText>

                  <AppIcon
                    name="ChevronRight"
                    size={18}
                    color={colors.textTertiary}
                  />
                </Pressable>
              ))}
            </View>

            {/* About the App */}
            <AppText variant="subtitle1" bold style={styles.sectionTitle}>
              About the App
            </AppText>

            <View
              style={[styles.menuCard, { backgroundColor: colors.surface }]}
            >
              {aboutItems.map((item, index) => (
                <Pressable
                  key={item?.id}
                  onPress={item?.onPress}
                  style={({ pressed }) => [
                    styles.menuRow,
                    pressed && { backgroundColor: colors.backgroundSecondary },
                    index !== aboutItems.length - 1 && {
                      borderBottomColor: colors.divider,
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
                      size={19}
                      color={colors.textSecondary}
                    />
                  </View>

                  <AppText variant="subtitle2" bold style={styles.menuTitle}>
                    {item?.title}
                  </AppText>

                  <AppIcon
                    name="ChevronRight"
                    size={18}
                    color={colors.textTertiary}
                  />
                </Pressable>
              ))}
            </View>

            {/* Sign Out */}
            <View
              style={[styles.menuCard, { backgroundColor: colors.surface }]}
            >
              <AppSettingsRow
                icon="🚪"
                title="Sign Out"
                value=""
                onPress={() => setModalVisible(true)}
                showDivider={false}
              />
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
    </View>
  );
};

export default ProfileScreen;
