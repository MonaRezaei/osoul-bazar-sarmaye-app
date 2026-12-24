import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { AppIcon, type MaterialIconName } from './app-icon';
import { RtlText } from './rtl-text';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  icon?: MaterialIconName;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function PrimaryButton({
  title,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  style,
}: PrimaryButtonProps) {
  const palette = useTheme();

  const bg =
    variant === 'primary'
      ? palette.primary
      : variant === 'danger'
        ? palette.danger
        : variant === 'secondary'
          ? palette.backgroundSelected
          : 'transparent';

  const fg =
    variant === 'primary'
      ? palette.primaryText
      : variant === 'danger'
        ? '#FFFFFF'
        : palette.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: bg,
          borderRadius: Radius.md,
          borderCurve: 'continuous',
          borderWidth: variant === 'outline' ? 1.2 : 0,
          borderColor: palette.primary,
          paddingVertical: Spacing.md,
          paddingHorizontal: Spacing.three,
          flexDirection: 'row-reverse',
          alignItems: 'center',
          justifyContent: 'center',
          gap: Spacing.two,
          opacity: disabled ? 0.45 : pressed ? 0.8 : 1,
        },
        style,
      ]}>
      {icon ? <AppIcon md={icon} size={20} color={fg} /> : null}
      <RtlText variant="headline" customColor={fg} align="center">
        {title}
      </RtlText>
    </Pressable>
  );
}
