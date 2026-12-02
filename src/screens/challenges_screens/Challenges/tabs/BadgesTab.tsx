import React, { memo } from 'react';
import { FlatList, StyleSheet, View, useWindowDimensions } from 'react-native';
import { AppText } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { radius } from '../../../../theme/radius';
import { spacing } from '../../../../theme/spacing';
import type { Badge } from '../data/challengesData';

interface BadgesTabProps {
  badges: Badge[];
}

const BadgesTab: React.FC<BadgesTabProps> = ({ badges }) => {
  const { theme } = useTheme();
  const { width } = useWindowDimensions();
  const { colors } = theme;

  const badgeWidth = (width - spacing.base * 2 - spacing.sm * 2) / 3;
  const earnedCount = badges.filter(b => b.earned).length;

  return (
    <View>
      <View style={localStyles.headerRow}>
        <AppText variant="h3" bold>
          Achievement badges
        </AppText>
        <AppText variant="caption" secondary bold>
          {earnedCount}/{badges.length} earned
        </AppText>
      </View>

      <FlatList
        data={badges}
        keyExtractor={item => item?.id.toString()}
        numColumns={3}
        scrollEnabled={false}
        contentContainerStyle={localStyles.badgesGrid}
        columnWrapperStyle={{ gap: spacing.sm }}
        renderItem={({ item: badge }) => (
          <View
            style={[
              localStyles.badgeCard,
              {
                width: badgeWidth,
                backgroundColor: colors.glassSurface,
                borderColor: badge.earned ? colors.primary : colors.glassBorder,
              },
              !badge.earned && localStyles.lockedBadge,
            ]}
          >
            <View
              style={[
                localStyles.badgeIcon,
                {
                  backgroundColor: badge.earned
                    ? colors.primaryLight
                    : colors.surfaceElevated,
                },
              ]}
            >
              <AppText variant="h3">{badge.emoji}</AppText>
            </View>

            <AppText
              variant="label"
              center
              numberOfLines={1}
              style={localStyles.badgeTitle}
            >
              {badge.title}
            </AppText>

            <AppText variant="caption" secondary center numberOfLines={2}>
              {badge.subtitle}
            </AppText>
          </View>
        )}
      />
    </View>
  );
};

const localStyles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  badgesGrid: {
    gap: spacing.sm,
  },
  badgeCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.sm + 2,
    alignItems: 'center',
    gap: spacing.xs,
  },
  lockedBadge: {
    opacity: 0.55,
  },
  badgeIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTitle: {
    marginTop: 2,
  },
});

export default memo(BadgesTab);
