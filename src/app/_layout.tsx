import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import { toastConfig } from '@/components/toast-config';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useState } from 'react';
import { View } from 'react-native';

const TAB_BAR_HEIGHT = 49;
const TOAST_GAP = 16;

import { AnimatedSplash } from '@/components/animated-splash';

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 250, fade: true });

export default function RootLayout() {
  const insets = useSafeAreaInsets();

  const [isSplashVisible, setIsSplashVisible] = useState(true);

  useEffect(() => {
    SplashScreen.hide();
  }, []);

  const finishSplash = useCallback(() => setIsSplashVisible(false), []);

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }} />
      <Toast config={toastConfig} position="bottom" bottomOffset={insets.bottom + TAB_BAR_HEIGHT + TOAST_GAP} />
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
        {isSplashVisible && <AnimatedSplash onFinish={finishSplash} />}
        <StatusBar style={isSplashVisible ? 'light' : 'dark'} />
      </View>
    </ThemeProvider>
  );
}
