import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../../components';
import type { AppTheme } from '../../../../theme';
import { spacing } from '../../../../theme/spacing';
import type { ChallengeTab } from '../data/challengesData';
import { CHALLENGE_TABS } from '../data/challengesData';

interface ChallengeTabsProps {
  activeTab: ChallengeTab;
  onSelectTab: (tab: ChallengeTab) => void;
  theme: AppTheme;
  counts?: Partial<Record<ChallengeTab, number>>;
}

const ChallengeTabs: React.FC<ChallengeTabsProps> = ({
  activeTab,
  onSelectTab,
  theme,
  counts,
}) => {
  const { colors } = theme;

  return (
    <View
      style={[localStyles.tabBar, { borderBottomColor: colors.glassBorder }]}
    >
      {CHALLENGE_TABS.map(tab => {
        const selected = activeTab === tab;
        const count = counts?.[tab];

        return (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onSelectTab(tab)}
            style={localStyles.tabItem}
          >
            <View style={localStyles.labelRow}>
              <AppText
                variant="subtitle2"
                bold={selected}
                style={{
                  color: selected ? colors.textPrimary : colors.textSecondary,
                }}
              >
                {tab}
              </AppText>
              {typeof count === 'number' && count > 0 ? (
                <View
                  style={[
                    localStyles.countPill,
                    {
                      backgroundColor: selected
                        ? colors.primaryLight
                        : colors.glassSurface,
                    },
                  ]}
                >
                  <AppText
                    variant="caption"
                    bold
                    style={{
                      color: selected ? colors.primary : colors.textSecondary,
                    }}
                  >
                    {count}
                  </AppText>
                </View>
              ) : null}
            </View>
            <View
              style={[
                localStyles.indicator,
                {
                  backgroundColor: selected ? colors.primary : 'transparent',
                },
              ]}
            />
          </Pressable>
        );
      })}
    </View>
  );
};

const localStyles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    marginBottom: spacing.md,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.sm,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingBottom: spacing.sm,
  },
  countPill: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 999,
  },
  indicator: {
    width: '100%',
    height: 2.5,
    borderRadius: 999,
  },
});

export default memo(ChallengeTabs);
