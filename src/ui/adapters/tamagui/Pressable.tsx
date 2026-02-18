import { YStack } from 'tamagui';
import type { ReactNode } from 'react';

export interface PressableProps {
  onPress?: () => void;
  onLongPress?: () => void;
  onPressIn?: () => void;
  onPressOut?: () => void;
  disabled?: boolean;
  hitSlop?: number | { top?: number; bottom?: number; left?: number; right?: number };
  children?: ReactNode;
  testID?: string;
}

export function Pressable({
  onPress,
  onLongPress,
  onPressIn,
  onPressOut,
  disabled = false,
  children,
  testID,
}: PressableProps) {
  return (
    <YStack
      onPress={disabled ? undefined : onPress}
      onLongPress={disabled ? undefined : onLongPress}
      onPressIn={disabled ? undefined : onPressIn}
      onPressOut={disabled ? undefined : onPressOut}
      cursor={disabled ? 'not-allowed' : 'pointer'}
      opacity={disabled ? 0.5 : 1}
      pressStyle={{ opacity: 0.7 }}
      testID={testID}
    >
      {children}
    </YStack>
  );
}
