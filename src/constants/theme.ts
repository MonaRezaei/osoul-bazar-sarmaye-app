import { Platform } from 'react-native';

export type ThemePresetId = 'emerald' | 'white-blue' | 'white-pink';
export type ThemeMode = 'light' | 'dark';

export interface AppPalette {
  text: string;
  textSecondary: string;
  textMuted: string;
  background: string;
  backgroundElement: string;
  backgroundSelected: string;
  surfaceSubtle: string;
  border: string;
  primary: string;
  primaryStrong: string;
  primarySoft: string;
  primaryText: string;
  gold: string;
  goldSoft: string;
  success: string;
  successSoft: string;
  danger: string;
  dangerSoft: string;
  warning: string;
  warningSoft: string;
  formulaBg: string;
  formulaText: string;
  formulaAccent: string;
}

export const Colors: Record<ThemeMode, AppPalette> = {
  light: {
    text: '#0F172A',
    textSecondary: '#475569',
    textMuted: '#64748B',
    background: '#F4F7F6',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E6F4EF',
    surfaceSubtle: '#EDF2F0',
    border: '#DCE5E1',
    primary: '#065F46',
    primaryStrong: '#044E3A',
    primarySoft: '#D1FAE5',
    primaryText: '#FFFFFF',
    gold: '#B45309',
    goldSoft: '#FEF3C7',
    success: '#059669',
    successSoft: '#D1FAE5',
    danger: '#DC2626',
    dangerSoft: '#FEE2E2',
    warning: '#D97706',
    warningSoft: '#FEF3C7',
    formulaBg: '#0B1F1A',
    formulaText: '#ECFDF5',
    formulaAccent: '#34D399',
  },
  dark: {
    text: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#94A3B8',
    background: '#08110F',
    backgroundElement: '#111E1B',
    backgroundSelected: '#19322C',
    surfaceSubtle: '#152522',
    border: '#213732',
    primary: '#10B981',
    primaryStrong: '#34D399',
    primarySoft: '#064E3B',
    primaryText: '#04231B',
    gold: '#FBBF24',
    goldSoft: '#452C07',
    success: '#34D399',
    successSoft: '#064E3B',
    danger: '#F87171',
    dangerSoft: '#451215',
    warning: '#FBBF24',
    warningSoft: '#452C07',
    formulaBg: '#050D0B',
    formulaText: '#ECFDF5',
    formulaAccent: '#34D399',
  },
};

export const ThemePalettes: Record<ThemePresetId, Record<ThemeMode, AppPalette>> = {
  emerald: {
    light: Colors.light,
    dark: Colors.dark,
  },
  'white-blue': {
    light: {
      text: '#0F172A',
      textSecondary: '#334155',
      textMuted: '#64748B',
      background: '#F6FAFF',
      backgroundElement: '#FFFFFF',
      backgroundSelected: '#EBF3FF',
      surfaceSubtle: '#F0F6FF',
      border: '#D6E4FF',
      primary: '#1D4ED8',
      primaryStrong: '#1E40AF',
      primarySoft: '#DBEAFE',
      primaryText: '#FFFFFF',
      gold: '#B45309',
      goldSoft: '#FEF3C7',
      success: '#059669',
      successSoft: '#D1FAE5',
      danger: '#DC2626',
      dangerSoft: '#FEE2E2',
      warning: '#D97706',
      warningSoft: '#FEF3C7',
      formulaBg: '#0F172A',
      formulaText: '#EFF6FF',
      formulaAccent: '#60A5FA',
    },
    dark: {
      text: '#F1F5F9',
      textSecondary: '#CBD5E1',
      textMuted: '#94A3B8',
      background: '#09111F',
      backgroundElement: '#111C31',
      backgroundSelected: '#172947',
      surfaceSubtle: '#14223A',
      border: '#203558',
      primary: '#3B82F6',
      primaryStrong: '#60A5FA',
      primarySoft: '#172554',
      primaryText: '#FFFFFF',
      gold: '#FBBF24',
      goldSoft: '#452C07',
      success: '#34D399',
      successSoft: '#064E3B',
      danger: '#F87171',
      dangerSoft: '#451215',
      warning: '#FBBF24',
      warningSoft: '#452C07',
      formulaBg: '#060C17',
      formulaText: '#EFF6FF',
      formulaAccent: '#60A5FA',
    },
  },
  'white-pink': {
    light: {
      text: '#1F1220',
      textSecondary: '#5B3A4C',
      textMuted: '#8B647A',
      background: '#FFF8FB',
      backgroundElement: '#FFFFFF',
      backgroundSelected: '#FDECF4',
      surfaceSubtle: '#FFF0F6',
      border: '#F8D4E6',
      primary: '#DB2777',
      primaryStrong: '#BE185D',
      primarySoft: '#FCE7F3',
      primaryText: '#FFFFFF',
      gold: '#B45309',
      goldSoft: '#FEF3C7',
      success: '#059669',
      successSoft: '#D1FAE5',
      danger: '#E11D48',
      dangerSoft: '#FFE4E6',
      warning: '#D97706',
      warningSoft: '#FEF3C7',
      formulaBg: '#2A0E1B',
      formulaText: '#FDF2F8',
      formulaAccent: '#F472B6',
    },
    dark: {
      text: '#FDF2F8',
      textSecondary: '#E7C6D8',
      textMuted: '#B890A7',
      background: '#170B14',
      backgroundElement: '#24121F',
      backgroundSelected: '#381B30',
      surfaceSubtle: '#2D1627',
      border: '#47243D',
      primary: '#F472B6',
      primaryStrong: '#F9A8D4',
      primarySoft: '#500724',
      primaryText: '#2A0817',
      gold: '#FBBF24',
      goldSoft: '#452C07',
      success: '#34D399',
      successSoft: '#064E3B',
      danger: '#FB7185',
      dangerSoft: '#4C0519',
      warning: '#FBBF24',
      warningSoft: '#452C07',
      formulaBg: '#12070F',
      formulaText: '#FDF2F8',
      formulaAccent: '#F472B6',
    },
  },
};

export interface ThemePresetMeta {
  id: ThemePresetId;
  label: string;
  swatchPrimary: string;
  swatchBg: string;
}

export const THEME_PRESETS: ThemePresetMeta[] = [
  {
    id: 'emerald',
    label: 'زمردی',
    swatchPrimary: '#065F46',
    swatchBg: '#E6F4EF',
  },
  {
    id: 'white-blue',
    label: 'سفید آبی',
    swatchPrimary: '#1D4ED8',
    swatchBg: '#FFFFFF',
  },
  {
    id: 'white-pink',
    label: 'سفید صورتی',
    swatchPrimary: '#DB2777',
    swatchBg: '#FFFFFF',
  },
];

export type ThemeColor = keyof AppPalette;

export const FontFamilies = {
  regular: 'Vazirmatn_400Regular',
  medium: 'Vazirmatn_500Medium',
  semiBold: 'Vazirmatn_600SemiBold',
  bold: 'Vazirmatn_700Bold',
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }) ?? 'monospace',
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  md: 12,
  three: 16,
  lg: 20,
  four: 24,
  five: 32,
  six: 48,
} as const;

export const Radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 24,
  full: 9999,
} as const;

export const Shadows = {
  card: '0 2px 10px rgba(15, 23, 42, 0.06)',
  raised: '0 8px 24px rgba(15, 23, 42, 0.12)',
} as const;

export const BottomTabInset = Platform.select({ ios: 70, android: 84, default: 88 }) ?? 84;
export const MaxContentWidth = 760;

export function toPersianDigits(input: number | string): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (d) => digits[Number(d)]);
}
