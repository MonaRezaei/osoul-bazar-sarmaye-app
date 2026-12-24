import { NativeTabs } from 'expo-router/native-tabs';

import { useTheme } from '@/hooks/use-theme';

export default function AppTabs() {
  const palette = useTheme();

  return (
    <NativeTabs
      backgroundColor={palette.backgroundElement}
      indicatorColor={palette.backgroundSelected}
      tintColor={palette.primary}
      labelStyle={{
        default: { color: palette.textMuted },
        selected: { color: palette.primary },
      }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
        <NativeTabs.Trigger.Label>خانه</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="chapters">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'book', selected: 'books.vertical.fill' }}
          md="menu_book"
        />
        <NativeTabs.Trigger.Label>فصل‌ها</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="formulas">
        <NativeTabs.Trigger.Icon sf="function" md="functions" />
        <NativeTabs.Trigger.Label>فرمول‌ها</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="plan">
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
        <NativeTabs.Trigger.Label>برنامه</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="exam">
        <NativeTabs.Trigger.Icon sf="timer" md="quiz" />
        <NativeTabs.Trigger.Label>آزمون</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
