import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useTheme } from '../../theme/useTheme';

interface GlassBackgroundProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const GlassBackground: React.FC<GlassBackgroundProps> = ({
  children,
  style,
}) => {
  const { theme } = useTheme();
  const { isDark } = theme;

  const baseColors = isDark
    ? ['#0B1512', '#172A21', '#0C1411']
    : ['#EAF7F1', '#F8FCFA', '#E7F4EE'];

  return (
    <LinearGradient colors={baseColors} style={[styles.root, style]}>
      <View pointerEvents="none" style={styles.glowLayer}>
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <RadialGradient id="topGlow" cx="82%" cy="14%" r="55%">
              <Stop
                offset="0%"
                stopColor={isDark ? '#2B5B44' : '#7EE8CF'}
                stopOpacity={isDark ? '0.45' : '0.28'}
              />
              <Stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </RadialGradient>
            <RadialGradient id="bottomGlow" cx="18%" cy="76%" r="58%">
              <Stop
                offset="0%"
                stopColor={isDark ? '#1D4639' : '#8AD4F5'}
                stopOpacity={isDark ? '0.40' : '0.22'}
              />
              <Stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#topGlow)" />
          <Rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#bottomGlow)"
          />
        </Svg>
      </View>
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  glowLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
});

export default GlassBackground;
