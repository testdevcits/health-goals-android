import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import HomeStack from './HomeStack';
import ChallengesStack from './ChallengesStack';
import GroupsStack from './GroupsStack';
import DiscoverStack from './DiscoverStack';
import ProfileStack from './ProfileStack';
import { fonts } from '../theme/fonts';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { useTheme } from '../theme/useTheme';
import AppIcon from '../assets/appicon/AppIcon';

export type MainTabParamList = {
  HomeTab: undefined;
  ChallengesTab: undefined;
  GroupsTab: undefined;
  DiscoverTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconProps = { color: string; size: number };

const HomeTabIcon = ({ color, size }: TabIconProps) => (
  <AppIcon name="House" color={color} size={size} />
);
const ChallengesTabIcon = ({ color, size }: TabIconProps) => (
  <AppIcon name="Trophy" color={color} size={size} />
);
const GroupsTabIcon = ({ color, size }: TabIconProps) => (
  <AppIcon name="UsersRound" color={color} size={size} />
);
const DiscoverTabIcon = ({ color, size }: TabIconProps) => (
  <AppIcon name="Compass" color={color} size={size} />
);
const ProfileTabIcon = ({ color, size }: TabIconProps) => (
  <AppIcon name="UserRound" color={color} size={size} />
);

const FloatingPillTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const { theme } = useTheme();
  const { colors, isDark } = theme;
  const insets = useSafeAreaInsets();
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';
    const showSub = Keyboard.addListener(showEvent, () =>
      setKeyboardVisible(true),
    );
    const hideSub = Keyboard.addListener(hideEvent, () =>
      setKeyboardVisible(false),
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const focusedRoute = state.routes[state.index];
  const focusedOptions = focusedRoute
    ? descriptors[focusedRoute.key]?.options
    : undefined;
  const flattenedTabBarStyle = StyleSheet.flatten(
    focusedOptions?.tabBarStyle,
  ) as { display?: string } | undefined;

  if (keyboardVisible || flattenedTabBarStyle?.display === 'none') {
    return null;
  }

  const outerPillBg = isDark ? '#1E2228' : colors.surface;
  const activeBubbleBg = isDark ? '#353B45' : colors.primaryLight;
  const activeTint = isDark ? colors.white : colors.primary;
  const inactiveTint = isDark ? '#8E95A0' : colors.textTertiary;

  return (
    <View
      style={[
        styles.outerWrapper,
        {
          backgroundColor: 'transparent',
          paddingBottom: Math.max(insets.bottom, spacing.sm),
        },
      ]}
    >
      <View
        style={[
          styles.pillContainer,
          {
            backgroundColor: outerPillBg,
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : colors.border,
            shadowColor: colors.black,
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const label =
            typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : options.title ?? route.name;
          const tintColor = isFocused ? activeTint : inactiveTint;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[
                styles.tabItem,
                isFocused && { backgroundColor: activeBubbleBg },
              ]}
            >
              {options.tabBarIcon
                ? options.tabBarIcon({
                    focused: isFocused,
                    color: tintColor,
                    size: 20,
                  })
                : null}
              <Text
                numberOfLines={1}
                style={[
                  styles.tabLabel,
                  {
                    color: tintColor,
                    fontFamily: isFocused ? fonts.semiBold : fonts.medium,
                  },
                ]}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const renderFloatingTabBar = (props: BottomTabBarProps) => (
  <FloatingPillTabBar {...props} />
);

const MainTabNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      detachInactiveScreens
      tabBar={renderFloatingTabBar}
      screenOptions={{
        headerShown: false,
        lazy: true,
        animation: 'none',
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: HomeTabIcon,
        }}
      />

      <Tab.Screen
        name="ChallengesTab"
        component={ChallengesStack}
        options={{
          tabBarLabel: 'Challenges',
          tabBarIcon: ChallengesTabIcon,
        }}
      />

      <Tab.Screen
        name="GroupsTab"
        component={GroupsStack}
        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? 'Groups';
          return {
            tabBarLabel: 'Groups',
            tabBarIcon: GroupsTabIcon,
            tabBarStyle:
              routeName === 'CreateFeedPost' ? { display: 'none' } : undefined,
          };
        }}
      />

      <Tab.Screen
        name="DiscoverTab"
        component={DiscoverStack}
        options={{
          tabBarLabel: 'Discover',
          tabBarIcon: DiscoverTabIcon,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ProfileTabIcon,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  outerWrapper: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
  },
  pillContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 5,
    elevation: 10,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 999,
    gap: 3,
    minHeight: 52,
  },
  tabLabel: {
    fontSize: typography.tabLabel.fontSize,
  },
});

export default MainTabNavigation;
