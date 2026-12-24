import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  type TabTriggerSlotProps,
  type TabListProps,
} from 'expo-router/ui';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, type MaterialIconName } from '@/components/ui/app-icon';
import { RtlText } from '@/components/ui/rtl-text';
import { MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />
      <TabList asChild>
        <WebBottomBar>
          <TabTrigger name="index" href="/" asChild>
            <WebTabItem label="خانه" icon="home" />
          </TabTrigger>
          <TabTrigger name="chapters" href="/chapters" asChild>
            <WebTabItem label="فصل‌ها" icon="menu-book" />
          </TabTrigger>
          <TabTrigger name="formulas" href="/formulas" asChild>
            <WebTabItem label="فرمول‌ها" icon="functions" />
          </TabTrigger>
          <TabTrigger name="plan" href="/plan" asChild>
            <WebTabItem label="برنامه" icon="calendar-month" />
          </TabTrigger>
          <TabTrigger name="exam" href="/exam" asChild>
            <WebTabItem label="آزمون" icon="quiz" />
          </TabTrigger>
        </WebBottomBar>
      </TabList>
    </Tabs>
  );
}

type WebTabItemProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & {
    label: string;
    icon: MaterialIconName;
  };

function WebTabItem({ label, icon, isFocused, ...props }: WebTabItemProps) {
  const palette = useTheme();
  const tint = isFocused ? palette.primary : palette.textMuted;

  return (
    <Pressable
      {...props}
      style={({ pressed }) => [
        styles.tabItem,
        isFocused && { backgroundColor: palette.backgroundSelected },
        pressed && { opacity: 0.75 },
      ]}>
      <AppIcon md={icon} size={22} color={tint} />
      <RtlText variant="caption" customColor={tint} align="center" numberOfLines={1}>
        {label}
      </RtlText>
    </Pressable>
  );
}

function WebBottomBar(props: TabListProps) {
  const palette = useTheme();

  return (
    <View
      {...props}
      style={[
        styles.barOuter,
        {
          backgroundColor: palette.backgroundElement,
          borderTopColor: palette.border,
        },
      ]}>
      <View style={styles.barInner}>{props.children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  barOuter: {
    borderTopWidth: 1,
    width: '100%',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.two,
  },
  barInner: {
    width: '100%',
    maxWidth: MaxContentWidth,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.one,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: Radius.md,
    gap: 2,
  },
});
