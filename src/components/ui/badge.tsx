import { View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { RtlText } from './rtl-text';

type BadgeTone = 'primary' | 'gold' | 'success' | 'danger' | 'neutral';

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
}

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const palette = useTheme();

  const toneMap: Record<BadgeTone, { bg: string; fg: string }> = {
    primary: { bg: palette.primarySoft, fg: palette.primary },
    gold: { bg: palette.goldSoft, fg: palette.gold },
    success: { bg: palette.successSoft, fg: palette.success },
    danger: { bg: palette.dangerSoft, fg: palette.danger },
    neutral: { bg: palette.surfaceSubtle, fg: palette.textSecondary },
  };

  return (
    <View
      style={{
        backgroundColor: toneMap[tone].bg,
        paddingHorizontal: Spacing.two + 2,
        paddingVertical: 3,
        borderRadius: Radius.full,
        alignSelf: 'flex-start',
      }}>
      <RtlText variant="caption" customColor={toneMap[tone].fg}>
        {label}
      </RtlText>
    </View>
  );
}
