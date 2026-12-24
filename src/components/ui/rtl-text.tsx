import { Text, type TextProps, type TextStyle } from 'react-native';

import { FontFamilies, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type RtlTextVariant =
  | 'hero'
  | 'title'
  | 'section'
  | 'headline'
  | 'body'
  | 'bodyMedium'
  | 'subhead'
  | 'caption'
  | 'formula';

const VARIANT_STYLES: Record<RtlTextVariant, TextStyle> = {
  hero: {
    fontSize: 26,
    lineHeight: 38,
    fontFamily: FontFamilies.bold,
  },
  title: {
    fontSize: 20,
    lineHeight: 32,
    fontFamily: FontFamilies.bold,
  },
  section: {
    fontSize: 17,
    lineHeight: 28,
    fontFamily: FontFamilies.bold,
  },
  headline: {
    fontSize: 15,
    lineHeight: 25,
    fontFamily: FontFamilies.semiBold,
  },
  body: {
    fontSize: 14,
    lineHeight: 24,
    fontFamily: FontFamilies.regular,
  },
  bodyMedium: {
    fontSize: 14,
    lineHeight: 24,
    fontFamily: FontFamilies.medium,
  },
  subhead: {
    fontSize: 13,
    lineHeight: 22,
    fontFamily: FontFamilies.regular,
  },
  caption: {
    fontSize: 12,
    lineHeight: 19,
    fontFamily: FontFamilies.medium,
  },
  formula: {
    fontSize: 14,
    lineHeight: 24,
    fontFamily: FontFamilies.mono,
    writingDirection: 'ltr',
    textAlign: 'left',
  },
};

export interface RtlTextProps extends TextProps {
  variant?: RtlTextVariant;
  color?: ThemeColor;
  customColor?: string;
  align?: 'right' | 'center' | 'left';
}

export function RtlText({
  variant = 'body',
  color = 'text',
  customColor,
  align,
  style,
  ...rest
}: RtlTextProps) {
  const palette = useTheme();
  const isFormula = variant === 'formula';

  return (
    <Text
      style={[
        VARIANT_STYLES[variant],
        {
          color: customColor ?? palette[color],
          writingDirection: isFormula ? 'ltr' : 'rtl',
          textAlign: align ?? (isFormula ? 'left' : 'right'),
        },
        style,
      ]}
      {...rest}
    />
  );
}
