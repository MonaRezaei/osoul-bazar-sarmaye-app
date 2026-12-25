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

      <NativeTabs.Trigger name="osoul">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'graduationcap', selected: 'graduationcap.fill' }}
          md="school"
        />
        <NativeTabs.Trigger.Label>آزمون اصول</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="options">
        <NativeTabs.Trigger.Icon
          sf={{ default: 'headphones', selected: 'headphones' }}
          md="headphones"
        />
        <NativeTabs.Trigger.Label>آموزش آپشن</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
