/**
 * Vitality App
 * Root entry point – wires ThemeProvider + Navigation
 */
import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from './src/theme/ThemeProvider';
import { useTheme } from './src/theme/useTheme';
import AppNavigation from './src/navigations/AppNavigation';
import { initializeBackgroundHealthSync } from './src/services/backgroundHealthSync';
import { OfflineBanner } from './src/components/common/OfflineBanner';
import GlassBackground from './src/components/common/GlassBackground';
import Toast from 'react-native-toast-message';
import { appToastConfig } from './src/components/common/AppToast';
import AppConfirmHost from './src/components/common/AppConfirmHost';
import AppErrorBoundary from './src/components/common/AppErrorBoundary';
import BootSplash from 'react-native-bootsplash';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import { logger } from './src/utils/logger';

function AppToastHost() {
  const insets = useSafeAreaInsets();

  return (
    <Toast
      config={appToastConfig}
      position="top"
      topOffset={Math.max(insets.top + 8, 24)}
      visibilityTime={3200}
      swipeable
    />
  );
}

function ThemedRoot() {
  const { theme } = useTheme();

  useEffect(() => {
    StatusBar.setBarStyle(
      theme.isDark ? 'light-content' : 'dark-content',
      true,
    );
  }, [theme.isDark]);

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        translucent
        backgroundColor="transparent"
      />
      <SafeAreaProvider
        style={{
          flex: 1,
          backgroundColor: 'transparent',
        }}
      >
        <GlassBackground>
          <SafeAreaView style={{ flex: 1, backgroundColor: 'transparent' }}>
            <OfflineBanner />
            <AppErrorBoundary>
              <AppNavigation />
            </AppErrorBoundary>
          </SafeAreaView>
          <AppToastHost />
          <AppConfirmHost />
        </GlassBackground>
      </SafeAreaProvider>
    </>
  );
}

function App() {
  useEffect(() => {
    const init = async () => {
      await BootSplash.hide({ fade: true });
    };

    init().catch(error => {
      logger.error('Could not hide the launch screen:', error);
    });
    initializeBackgroundHealthSync().catch(error => {
      logger.error('Could not initialize background health sync:', error);
    });
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <SafeAreaProvider>
          <ThemeProvider>
            <ThemedRoot />
          </ThemeProvider>
        </SafeAreaProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}

export default App;
