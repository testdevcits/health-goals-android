import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import React, { memo } from 'react';
import { AppText } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { radius } from '../../../../theme/radius';
import { spacing } from '../../../../theme/spacing';
import AppIcon from '../../../../assets/appicon/AppIcon';
import type { DiscoverClub } from '../../../../services/discover';

const DiscoverClubCard = ({
  club,
  loading,
  onToggleJoin,
}: {
  club: DiscoverClub;
  loading?: boolean;
  onToggleJoin: (club: DiscoverClub) => void;
}) => {
  const { theme } = useTheme();
  const { colors } = theme;
  const initials = (club.name || 'VC')
    .split(' ')
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.glassSurface,
          borderColor: club.isJoined ? colors.primary : colors.glassBorder,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <View
          style={[
            styles.avatarBadge,
            {
              backgroundColor: colors.primaryLight,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <AppText variant="subtitle2" bold style={{ color: colors.primary }}>
            {initials || 'VC'}
          </AppText>
        </View>

        <View style={styles.titleWrap}>
          <AppText variant="subtitle2" bold numberOfLines={1}>
            {club.name}
          </AppText>
          <View style={styles.metaRow}>
            {club.city ? (
              <View
                style={[styles.pill, { backgroundColor: colors.infoLight }]}
              >
                <AppIcon name="MapPin" size={11} color={colors.info} />
                <AppText variant="caption" style={{ color: colors.info }} bold>
                  {club.city}
                </AppText>
              </View>
            ) : null}
            {club.goalTag ? (
              <View
                style={[styles.pill, { backgroundColor: colors.primaryLight }]}
              >
                <AppText
                  variant="caption"
                  style={{ color: colors.primary }}
                  bold
                >
                  {club.goalTag.replace(/_/g, ' ')}
                </AppText>
              </View>
            ) : null}
          </View>
        </View>

        <Pressable
          onPress={() => onToggleJoin(club)}
          disabled={loading}
          style={({ pressed }) => [
            styles.joinButton,
            {
              backgroundColor: club.isJoined
                ? colors.primaryLight
                : colors.primary,
              borderWidth: club.isJoined ? 1 : 0,
              borderColor: colors.primary,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
          accessibilityRole="button"
          accessibilityLabel={
            club.isJoined ? `Leave ${club.name}` : `Join ${club.name}`
          }
        >
          {loading ? (
            <ActivityIndicator
              size="small"
              color={club.isJoined ? colors.primary : colors.white}
            />
          ) : (
            <View style={styles.joinInner}>
              {club.isJoined ? (
                <AppIcon name="Check" size={14} color={colors.primary} />
              ) : null}
              <AppText
                variant="buttonSm"
                style={{
                  color: club.isJoined ? colors.primary : colors.white,
                }}
              >
                {club.isJoined ? 'Joined' : 'Join'}
              </AppText>
            </View>
          )}
        </Pressable>
      </View>

      {club.description ? (
        <AppText
          variant="caption"
          secondary
          numberOfLines={2}
          style={styles.desc}
        >
          {club.description}
        </AppText>
      ) : null}

      <View style={[styles.footerRow, { borderTopColor: colors.glassBorder }]}>
        <View style={styles.membersWrap}>
          <AppIcon name="UsersRound" size={14} color={colors.primary} />
          <AppText variant="caption" secondary bold>
            {club.memberCount} {club.memberCount === 1 ? 'member' : 'members'}
          </AppText>
        </View>
        <AppText variant="caption" style={{ color: colors.textTertiary }}>
          {club.isJoined ? 'Active member' : 'Open community'}
        </AppText>
      </View>
    </View>
  );
};

export default memo(DiscoverClubCard);

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.base,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  avatarBadge: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  joinButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    minWidth: 78,
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  desc: {
    lineHeight: 18,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  membersWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
