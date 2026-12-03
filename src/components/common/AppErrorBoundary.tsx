import React from 'react';
import { StyleSheet, View } from 'react-native';
import AppButton from './AppButton';
import AppText from './AppText';
import { useTheme } from '../../theme/useTheme';
import { logger } from '../../utils/logger';

interface ErrorFallbackProps {
  onReset: () => void;
}

const ErrorFallback: React.FC<ErrorFallbackProps> = ({ onReset }) => {
  const { theme } = useTheme();
  const { colors, spacing, radius } = theme;

  return (
    <View
      style={[
        styles.container,
        { padding: spacing.xl, backgroundColor: colors.background },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.glassSurfaceStrong,
            borderColor: colors.glassBorder,
            borderRadius: radius.xl,
            padding: spacing.xl,
          },
        ]}
      >
        <AppText variant="h3" bold center mb={spacing.xs}>
          Something went wrong
        </AppText>
        <AppText variant="body2" secondary center mb={spacing.lg}>
          An unexpected error occurred. Tap below to reload this screen.
        </AppText>
        <AppButton title="Try Again" onPress={onReset} />
      </View>
    </View>
  );
};

interface AppErrorBoundaryProps {
  children: React.ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    logger.error('[AppErrorBoundary]', error, errorInfo?.componentStack);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return <ErrorFallback onReset={this.handleReset} />;
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    borderWidth: 1,
  },
});

export default AppErrorBoundary;
