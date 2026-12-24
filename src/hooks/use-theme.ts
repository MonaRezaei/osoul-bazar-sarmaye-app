import { useCallback, useSyncExternalStore } from 'react';

import {
  ThemePalettes,
  type AppPalette,
  type ThemeMode,
  type ThemePresetId,
} from '@/constants/theme';
import { storage } from '@/utils/storage';

const THEME_PRESET_KEY = 'osoul_theme_preset_v1';
const THEME_MODE_KEY = 'osoul_theme_mode_v1';
const DEFAULT_PRESET: ThemePresetId = 'emerald';
const DEFAULT_MODE: ThemeMode = 'light';

function isValidPreset(value: unknown): value is ThemePresetId {
  return value === 'emerald' || value === 'white-blue' || value === 'white-pink';
}

function isValidMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function useAppTheme(): {
  preset: ThemePresetId;
  setPreset: (next: ThemePresetId) => void;
  mode: ThemeMode;
  setMode: (next: ThemeMode) => void;
  toggleMode: () => void;
  palette: AppPalette;
  isDark: boolean;
} {
  const storedPreset = useSyncExternalStore(
    (cb) => storage.subscribe(THEME_PRESET_KEY, cb),
    () => storage.get<ThemePresetId>(THEME_PRESET_KEY, DEFAULT_PRESET),
    () => DEFAULT_PRESET
  );

  const storedMode = useSyncExternalStore(
    (cb) => storage.subscribe(THEME_MODE_KEY, cb),
    () => storage.get<ThemeMode>(THEME_MODE_KEY, DEFAULT_MODE),
    () => DEFAULT_MODE
  );

  const preset: ThemePresetId = isValidPreset(storedPreset) ? storedPreset : DEFAULT_PRESET;
  const mode: ThemeMode = isValidMode(storedMode) ? storedMode : DEFAULT_MODE;
  const isDark = mode === 'dark';
  const palette = ThemePalettes[preset][mode];

  const setPreset = useCallback((next: ThemePresetId) => {
    storage.set<ThemePresetId>(THEME_PRESET_KEY, next);
  }, []);

  const setMode = useCallback((next: ThemeMode) => {
    storage.set<ThemeMode>(THEME_MODE_KEY, next);
  }, []);

  const toggleMode = useCallback(() => {
    const current = storage.get<ThemeMode>(THEME_MODE_KEY, DEFAULT_MODE);
    storage.set<ThemeMode>(THEME_MODE_KEY, current === 'dark' ? 'light' : 'dark');
  }, []);

  return { preset, setPreset, mode, setMode, toggleMode, palette, isDark };
}

export function useTheme(): AppPalette {
  return useAppTheme().palette;
}
