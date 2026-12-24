import { View } from 'react-native';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface ProgressBarProps {
  progress: number; // 0 to 100
  color?: string;
  height?: number;
}

export function ProgressBar({ progress, color, height = 8 }: ProgressBarProps) {
  const palette = useTheme();
  const clamped = Math.max(0, Math.min(100, progress));

  return (
    <View
      style={{
        height,
        borderRadius: Radius.full,
        backgroundColor: palette.surfaceSubtle,
        overflow: 'hidden',
        flexDirection: 'row-reverse',
      }}>
      <View
        style={{
          width: `${clamped}%`,
          height: '100%',
          borderRadius: Radius.full,
          backgroundColor: color ?? palette.primary,
        }}
      />
    </View>
  );
}
