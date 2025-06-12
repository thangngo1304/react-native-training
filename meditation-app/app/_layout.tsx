import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'nativewind';
import { ClerkLoaded, ClerkProvider } from '@clerk/clerk-expo';
import { tokenCache } from '@clerk/clerk-expo/token-cache';
import 'react-native-reanimated';
import Toast from 'react-native-toast-message';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import '../global.css';
import { ThemeProvider, useTheme } from '@/theme';
import { publishableKey } from '@/constants';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export const queryClient = new QueryClient({
  defaultOptions: {},
});

const RootLayout = () => {
  const [loaded] = useFonts({
    HelveticaNeue: require('@/assets/fonts/HelveticaNeue-Medium.otf'),
    'HelveticaNeue-Light': require('@/assets/fonts/HelveticaNeue-Light.otf'),
    'HelveticaNeue-Bold': require('@/assets/fonts/HelveticaNeue-Bold.otf'),
  });

  const { theme } = useTheme();
  const { setColorScheme } = useColorScheme();

  useEffect(() => {
    setColorScheme(theme);
  }, [theme]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
        <ClerkLoaded>
          <ThemeProvider>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            />
            <StatusBar style="auto" />
            <Toast />
          </ThemeProvider>
        </ClerkLoaded>
      </ClerkProvider>
    </QueryClientProvider>
  );
}

export default RootLayout;
