import React, { memo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { AppText, SectionHeader } from '../../../../components';
import { useTheme } from '../../../../theme/useTheme';
import { QUICK_ACTIONS } from '../const';
import { createHomeStyles } from '../styles.Home';

type QuickActionRoute = 'WorkoutSession' | 'Challenges';

const QuickActions: React.FC<{
  onActionPress: (route: QuickActionRoute) => void;
}> = ({ onActionPress }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createHomeStyles(theme), [theme]);

  return (
    <>
      <SectionHeader sectionTitle="Quick Actions" />
      <View style={styles.quickActionsRow}>
        {QUICK_ACTIONS.map(action => (
          <TouchableOpacity
            key={action.id}
            activeOpacity={0.85}
            style={styles.quickActionCard}
            accessibilityRole="button"
            accessibilityLabel={action.label}
            onPress={() => onActionPress(action.screenName)}
          >
            <View
              style={[
                styles.quickActionIconBox,
                {
                  backgroundColor: theme.isDark
                    ? theme.colors.glassSurface
                    : action.bg,
                  borderWidth: 1,
                  borderColor: theme.colors.glassBorder,
                },
              ]}
            >
              <Text style={styles.quickActionEmoji}>{action.emoji}</Text>
            </View>
            <AppText variant="subtitle2" bold center>
              {action.label}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );
};

export default memo(QuickActions);
