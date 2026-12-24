import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolView, type SFSymbol } from 'expo-symbols';
import type { ComponentProps } from 'react';

export type MaterialIconName = ComponentProps<typeof MaterialIcons>['name'];

interface AppIconProps {
  md: MaterialIconName;
  sf?: SFSymbol;
  size?: number;
  color: string;
}

export function AppIcon({ md, sf, size = 22, color }: AppIconProps) {
  if (process.env.EXPO_OS === 'ios' && sf) {
    return (
      <SymbolView
        name={sf}
        tintColor={color}
        resizeMode="scaleAspectFit"
        style={{ width: size, height: size }}
      />
    );
  }
  return <MaterialIcons name={md} size={size} color={color} />;
}
