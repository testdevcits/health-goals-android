import React, { memo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../../components';
import AppIcon from '../../../../assets/appicon/AppIcon';
import { useTheme } from '../../../../theme/useTheme';
import { radius } from '../../../../theme/radius';
import { spacing } from '../../../../theme/spacing';
import type { DiscoverClub } from '../../../../services/discover';

interface DiscoverClubCardProps {
  club: DiscoverClub;
  loading: boolean;
  onToggleJoin: (club: DiscoverClub) => void;
}

const DiscoverClubCard: React.FC<DiscoverClubCardProps> = ({
  club,
  loading,
  onToggleJoin,
}) => {
  const { theme } = useTheme();
  const { colors } = theme;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <View style={styles.titleWrap}>
          <AppText variant="subtitle2" bold>
            {club.name}
          </AppText>
          <View style={styles.metaRow}>
            {club.city ? (
              <View
                style={[styles.pill, { backgroundColor: colors.infoLight }]}
              >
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
          style={[
            styles.joinButton,
            {
              backgroundColor: club.isJoined
                ? colors.backgroundSecondary
                : colors.primary,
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
              color={club.isJoined ? colors.textPrimary : colors.white}
            />
          ) : (
            <AppText
              variant="buttonSm"
              style={{
                color: club.isJoined ? colors.textPrimary : colors.white,
              }}
            >
              {club.isJoined ? 'Joined ✓' : 'Join Club'}
            </AppText>
          )}
        </Pressable>
      </View>

      <AppText variant="caption" secondary>
        {club.description}
      </AppText>

      <View style={styles.footerRow}>
        <View style={styles.membersWrap}>
          <AppIcon name="UsersRound" size={14} color={colors.textSecondary} />
          <AppText variant="caption" secondary>
            {club.memberCount} {club.memberCount === 1 ? 'member' : 'members'}
          </AppText>
        </View>
      </View>
    </View>
  );
};

export default memo(DiscoverClubCard);

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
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
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.full,
  },
  joinButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    minWidth: 88,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  membersWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
