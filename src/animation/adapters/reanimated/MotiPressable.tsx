import { useCallback } from 'react';
import { MotiPressable as MotiPressableOriginal } from 'moti/interactions';
import * as Haptics from 'expo-haptics';
import type { ReactNode } from 'react';

export interface MotiPressableProps {
  onPress?: () => void;
  onLongPress?: () => void;
  disabled?: boolean;
  children?: ReactNode | ((state: { pressed: boolean; hovered: boolean }) => ReactNode);
  containerStyle?: object;
  animate?: object | ((state: { pressed: boolean; hovered: boolean }) => object);
  from?: object;
  transition?: {
    type?: 'timing' | 'spring';
    duration?: number;
    damping?: number;
    stiffness?: number;
  };
  hapticFeedback?: boolean;
  testID?: string;
}

export function MotiPressable({
  onPress,
  onLongPress,
  disabled = false,
  children,
  containerStyle,
  animate,
  from,
  transition,
  hapticFeedback = true,
  testID,
}: MotiPressableProps) {
  const handlePress = useCallback(() => {
    if (disabled) return;
    if (hapticFeedback) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress?.();
  }, [disabled, hapticFeedback, onPress]);

  const defaultAnimate = useCallback(({ pressed, hovered }: { pressed: boolean; hovered: boolean }) => {
    'worklet';
    return {
      scale: pressed ? 0.97 : hovered ? 1.02 : 1,
      opacity: disabled ? 0.5 : pressed ? 0.9 : 1,
    };
  }, [disabled]);

  const defaultTransition = {
    type: 'spring' as const,
    damping: 15,
    stiffness: 400,
  };

  return (
    <MotiPressableOriginal
      onPress={handlePress}
      onLongPress={disabled ? undefined : onLongPress}
      disabled={disabled}
      containerStyle={containerStyle}
      animate={animate ?? defaultAnimate}
      from={from}
      transition={transition ?? defaultTransition}
      testID={testID}
    >
      {children}
    </MotiPressableOriginal>
  );
}
