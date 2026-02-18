import { useEffect, useState } from 'react';
import { Slot, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TamaguiProvider } from 'tamagui';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

import config from '../tamagui.config';
import { useUserStore } from '../src/stores/userStore';
import { DatabaseProvider } from '../src/db';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore if splash screen is already hidden
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 2,
    },
  },
});

function useProtectedRoute() {
  const segments = useSegments();
  const router = useRouter();
  const { isAuthenticated } = useUserStore();

  useEffect(() => {
    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      router.replace('/(auth)/welcome');
    } else if (isAuthenticated && inAuthGroup) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, segments, router]);
}

function RootLayoutNav() {
  useProtectedRoute();

  return (
    <>
      <Slot />
      <StatusBar style="auto" />
    </>
  );
}

function DatabaseWrapper({ children }: { children: React.ReactNode }) {
  const [dbError, setDbError] = useState<Error | null>(null);

  if (dbError) {
    console.error('Database initialization error:', dbError);
  }

  return (
    <DatabaseProvider onError={setDbError}>
      {children}
    </DatabaseProvider>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter: require('@tamagui/font-inter/otf/Inter-Medium.otf'),
    InterBold: require('@tamagui/font-inter/otf/Inter-Bold.otf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <TamaguiProvider config={config} defaultTheme="light">
          <QueryClientProvider client={queryClient}>
            <DatabaseWrapper>
              <RootLayoutNav />
            </DatabaseWrapper>
          </QueryClientProvider>
        </TamaguiProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
