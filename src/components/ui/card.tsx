import { View, type ViewProps } from 'react-native';

import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface CardProps extends ViewProps {
  variant?: 'elevated' | 'subtle' | 'highlighted';
  padding?: number;
}

export function Card({
  variant = 'elevated',
  padding = Spacing.three,
  style,
  children,
  ...rest
}: CardProps) {
  const palette = useTheme();

  const bg =
    variant === 'highlighted'
      ? palette.backgroundSelected
      : variant === 'subtle'
        ? palette.surfaceSubtle
        : palette.backgroundElement;

  return (
    <View
      style={[
        {
          backgroundColor: bg,
          borderRadius: Radius.lg,
          borderCurve: 'continuous',
          padding,
          borderWidth: 1,
          borderColor: variant === 'highlighted' ? palette.primary : palette.border,
          boxShadow: variant === 'elevated' ? Shadows.card : undefined,
        },
        style,
      ]}
      {...rest}>
      {children}
    </View>
  );
}
