import React, { memo, useMemo } from 'react';
import { Member, GroupChallenge } from '../../constants';
import { useTheme } from '../../../../../theme/useTheme';
import createGroupOverviewStyles from './styles.GroupOverview';
import { OverviewShimmer } from '../group_detail_shimmer/GroupDetailShimmer';
import { createGroupDetailShimmerStyles } from '../group_detail_shimmer/styles.GroupDetailShimmer';
import { GoalCard } from './GoalCard';
import { WeeklyChart } from './WeeklyChart';
import { MemberRow } from './MemberRow';
import { MemberAvatar } from './MemberAvatar';

interface Props {
  members: Member[];
  challenges?: GroupChallenge[];
  onNewChallenge?: () => void;
  loading?: boolean;
}

export const GroupOverview: React.FC<Props> = memo(
  ({ members, loading = false }) => {
    const { theme } = useTheme();
    const { colors, spacing, radius } = theme;
    const styles = useMemo(
      () => createGroupOverviewStyles(colors, spacing, radius),
      [colors, spacing, radius],
    );
    const shimmerStyles = useMemo(
      () => createGroupDetailShimmerStyles(colors, spacing),
      [colors, spacing],
    );

    if (loading) {
      return <OverviewShimmer styles={shimmerStyles} />;
    }

    return (
      <>
        <GoalCard styles={styles} members={members} />

        <WeeklyChart styles={styles} members={members} />
      </>
    );
  },
);

export { GoalCard, WeeklyChart, MemberRow, MemberAvatar };
export default GroupOverview;
