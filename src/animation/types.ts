import type { ReactNode } from 'react';
import type { ViewStyle, TextStyle } from 'react-native';

export type AnimationPreset =
  | 'fadeIn'
  | 'fadeOut'
  | 'slideUp'
  | 'slideDown'
  | 'slideLeft'
  | 'slideRight'
  | 'scaleIn'
  | 'scaleOut'
  | 'bounceIn'
  | 'bounceOut';

export type EasingType = 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'spring';

export interface AnimationConfig {
  duration?: number;
  delay?: number;
  easing?: EasingType;
}

export interface SpringConfig {
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
  restDisplacementThreshold?: number;
  restSpeedThreshold?: number;
}

export interface AnimatedViewProps {
  entering?: AnimationPreset;
  exiting?: AnimationPreset;
  style?: ViewStyle;
  children?: ReactNode;
  delay?: number;
  duration?: number;
  testID?: string;
}

export interface AnimatedTextProps {
  entering?: AnimationPreset;
  exiting?: AnimationPreset;
  style?: TextStyle;
  children?: ReactNode;
  delay?: number;
  duration?: number;
}

export interface MotiAnimateState {
  opacity?: number;
  scale?: number;
  translateX?: number;
  translateY?: number;
  rotate?: string;
  backgroundColor?: string;
}

export interface MotiViewProps {
  from?: MotiAnimateState;
  animate?: MotiAnimateState;
  exit?: MotiAnimateState;
  transition?: AnimationConfig & {
    type?: 'timing' | 'spring' | 'decay';
    loop?: boolean;
    repeat?: number;
    repeatReverse?: boolean;
  };
  exitTransition?: AnimationConfig;
  style?: ViewStyle;
  children?: ReactNode;
  delay?: number;
  testID?: string;
}

export interface MotiTextProps extends Omit<MotiViewProps, 'style'> {
  style?: TextStyle;
}

export interface AnimatedPressableProps extends AnimatedViewProps {
  onPress?: () => void;
  onLongPress?: () => void;
  onPressIn?: () => void;
  onPressOut?: () => void;
  disabled?: boolean;
  scaleOnPress?: number;
  opacityOnPress?: number;
}

export interface AnimatedCardProps extends AnimatedViewProps {
  onPress?: () => void;
  elevated?: boolean;
  elevationLevel?: 1 | 2 | 3 | 4;
}

export interface StaggerConfig {
  stagger?: number;
  delay?: number;
  duration?: number;
  reverse?: boolean;
}

export interface TransitionConfig {
  type: 'layout' | 'fade' | 'slide';
  duration?: number;
}

export interface AnimatedListItemProps extends AnimatedViewProps {
  index: number;
  staggerDelay?: number;
}
