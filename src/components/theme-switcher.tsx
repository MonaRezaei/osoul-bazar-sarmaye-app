import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { RtlText } from '@/components/ui/rtl-text';
import {
  Radius,
  Spacing,
  THEME_PRESETS,
  type ThemeMode,
  type ThemePresetId,
} from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-theme';

export function ThemeSwitcher() {
  const { preset, setPreset, mode, setMode, palette } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.backgroundElement,
          borderColor: palette.border,
        },
      ]}>
      {/* Row 1: Color Palette Picker */}
      <View style={styles.row}>
        <View style={styles.labelRow}>
          <AppIcon md="palette" size={18} color={palette.primary} />
          <RtlText variant="caption" customColor={palette.textSecondary}>
            رنگ تم:
          </RtlText>
        </View>

        <View style={styles.optionsRow}>
          {THEME_PRESETS.map((item) => {
            const active = preset === item.id;
            return (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`انتخاب تم ${item.label}`}
                onPress={() => setPreset(item.id as ThemePresetId)}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    backgroundColor: active ? palette.backgroundSelected : palette.surfaceSubtle,
                    borderColor: active ? palette.primary : palette.border,
                    opacity: pressed ? 0.78 : 1,
                  },
                ]}>
                <View
                  style={[
                    styles.swatchOuter,
                    {
                      backgroundColor: item.swatchBg,
                      borderColor: item.swatchPrimary,
                    },
                  ]}>
                  <View style={[styles.swatchInner, { backgroundColor: item.swatchPrimary }]} />
                </View>
                <RtlText
                  variant="caption"
                  customColor={active ? palette.primary : palette.textSecondary}>
                  {item.label}
                </RtlText>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.divider, { backgroundColor: palette.border }]} />

      {/* Row 2: Day / Night Mode Picker */}
      <View style={styles.row}>
        <View style={styles.labelRow}>
          <AppIcon
            md={mode === 'dark' ? 'dark-mode' : 'light-mode'}
            size={18}
            color={palette.primary}
          />
          <RtlText variant="caption" customColor={palette.textSecondary}>
            حالت نمایش:
          </RtlText>
        </View>

        <View
          style={[
            styles.modeSegment,
            {
              backgroundColor: palette.surfaceSubtle,
              borderColor: palette.border,
            },
          ]}>
          {(
            [
              { key: 'light' as ThemeMode, label: 'حالت روز', icon: 'light-mode' as const },
              { key: 'dark' as ThemeMode, label: 'حالت شب', icon: 'dark-mode' as const },
            ] as const
          ).map((item) => {
            const active = mode === item.key;
            return (
              <Pressable
                key={item.key}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={item.label}
                onPress={() => setMode(item.key)}
                style={({ pressed }) => [
                  styles.modeBtn,
                  {
                    backgroundColor: active ? palette.primary : 'transparent',
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}>
                <AppIcon
                  md={item.icon}
                  size={15}
                  color={active ? palette.primaryText : palette.textSecondary}
                />
                <RtlText
                  variant="caption"
                  customColor={active ? palette.primaryText : palette.textSecondary}>
                  {item.label}
                </RtlText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two + 2,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  divider: {
    height: 1,
    width: '100%',
    opacity: 0.7,
  },
  labelRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
  optionsRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
    borderWidth: 1.2,
  },
  swatchOuter: {
    width: 16,
    height: 16,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchInner: {
    width: 8,
    height: 8,
    borderRadius: Radius.full,
  },
  modeSegment: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    padding: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    gap: 4,
  },
  modeBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
});
