import {
  Vazirmatn_400Regular,
  Vazirmatn_500Medium,
  Vazirmatn_600SemiBold,
  Vazirmatn_700Bold,
  useFonts,
} from '@expo-google-fonts/vazirmatn';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { FontFamilies } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-theme';
import '@/utils/install-storage';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { palette, isDark } = useAppTheme();

  const [fontsLoaded, fontError] = useFonts({
    Vazirmatn_400Regular,
    Vazirmatn_500Medium,
    Vazirmatn_600SemiBold,
    Vazirmatn_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: palette.backgroundElement },
          headerTintColor: palette.primary,
          headerTitleAlign: 'center',
          headerTitleStyle: {
            fontFamily: FontFamilies.bold,
            fontSize: 16,
            color: palette.text,
          },
          contentStyle: { backgroundColor: palette.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="chapters"
          options={{
            title: 'فصل‌ها و درسنامه‌ها',
            headerBackTitle: 'آزمون اصول',
          }}
        />
        <Stack.Screen
          name="formulas"
          options={{
            title: 'بانک فرمول‌های آزمون',
            headerBackTitle: 'آزمون اصول',
          }}
        />
        <Stack.Screen
          name="plan"
          options={{
            title: 'برنامه‌ریزی آموزشی',
            headerBackTitle: 'آزمون اصول',
          }}
        />
        <Stack.Screen
          name="exam"
          options={{
            title: 'شبیه‌ساز آزمون رسمی',
            headerBackTitle: 'آزمون اصول',
          }}
        />
        <Stack.Screen
          name="chapter/[id]"
          options={{
            title: 'تمرین فصل',
            headerBackTitle: 'فصل‌ها',
          }}
        />
        <Stack.Screen
          name="review"
          options={{
            title: 'مرور غلط‌ها و نشان‌شده‌ها',
            headerBackTitle: 'بازگشت',
          }}
        />
        <Stack.Screen
          name="option/[id]"
          options={{
            title: 'درسنامه و پادکست آپشن',
            headerBackTitle: 'آموزش آپشن',
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
