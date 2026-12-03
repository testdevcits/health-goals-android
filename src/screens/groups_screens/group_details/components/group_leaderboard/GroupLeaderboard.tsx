import React, { memo, useCallback, useMemo } from 'react';
import { FlatList, View, type ListRenderItem } from 'react-native';
import { AppEmptyState, AppText } from '../../../../../components';
import { Member } from '../../constants';
import { MemberRow } from '../group_overview/MemberRow';
import { useTheme } from '../../../../../theme/useTheme';
import createGroupOverviewStyles from '../group_overview/styles.GroupOverview';
import { LeaderboardShimmer } from '../group_detail_shimmer/GroupDetailShimmer';
import { createGroupDetailShimmerStyles } from '../group_detail_shimmer/styles.GroupDetailShimmer';
import styles from './styles.GroupLeaderboard';

interface Props {
  members: Member[];
  loading?: boolean;
}

export const GroupLeaderboard: React.FC<Props> = memo(
  ({ members, loading = false }) => {
    const { theme } = useTheme();
    const { colors, spacing, radius } = theme;
    const overviewStyles = useMemo(
      () => createGroupOverviewStyles(colors, spacing, radius),
      [colors, spacing, radius],
    );
    const shimmerStyles = useMemo(
      () => createGroupDetailShimmerStyles(colors, spacing),
      [colors, spacing],
    );

    const renderMember = useCallback<ListRenderItem<Member>>(
      ({ item, index }) => (
        <MemberRow
          member={item}
          index={index}
          colors={colors}
          styles={overviewStyles}
        />
      ),
      [colors, overviewStyles],
    );

    if (loading) {
      return <LeaderboardShimmer styles={shimmerStyles} />;
    }

    return (
      <>
        <View style={styles.leaderboardIntro}>
          <AppText variant="caption" secondary center>
            Group ranking · This week
          </AppText>
        </View>

        <View style={overviewStyles.section}>
          <View style={overviewStyles.sectionHeading}>
            <AppText variant="subtitle1">Top Contributors</AppText>
          </View>
          <View style={overviewStyles.contributorsCard}>
            <FlatList
              data={members}
              keyExtractor={item => item?.id}
              renderItem={renderMember}
              scrollEnabled={false}
              ListEmptyComponent={
                <AppEmptyState
                  title="No leaderboard data yet"
                  description="Member activity will appear here after it syncs."
                />
              }
            />
          </View>
        </View>
      </>
    );
  },
);
