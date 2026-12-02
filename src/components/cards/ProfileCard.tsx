import { StyleSheet, View, ViewStyle } from 'react-native';
import React, { memo } from 'react';
import { useTheme } from '../../theme/useTheme';

const ProfileCard: React.FC<{
  children: React.ReactNode;
  style?: ViewStyle;
}> = ({ children, style }) => {
  const { colors } = useTheme().theme;
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.glassSurface,
          borderColor: colors.glassBorder,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

export default memo(ProfileCard);

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
});
