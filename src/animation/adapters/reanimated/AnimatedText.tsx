import Animated, {
  FadeIn,
  FadeOut,
  SlideInUp,
  SlideInDown,
  ZoomIn,
  ZoomOut,
  type EntryExitAnimationFunction,
} from 'react-native-reanimated';
import { StyleSheet, Text } from 'react-native';
import type { AnimatedTextProps, AnimationPreset } from '../../types';

type AnimationBuilder = typeof FadeIn | EntryExitAnimationFunction;

const AnimatedNativeText = Animated.createAnimatedComponent(Text);

const enteringAnimations: Record<AnimationPreset, AnimationBuilder | undefined> = {
  fadeIn: FadeIn,
  fadeOut: undefined,
  slideUp: SlideInUp,
  slideDown: SlideInDown,
  slideLeft: undefined,
  slideRight: undefined,
  scaleIn: ZoomIn,
  scaleOut: undefined,
  bounceIn: undefined,
  bounceOut: undefined,
};

const exitingAnimations: Record<AnimationPreset, AnimationBuilder | undefined> = {
  fadeIn: undefined,
  fadeOut: FadeOut,
  slideUp: undefined,
  slideDown: undefined,
  slideLeft: undefined,
  slideRight: undefined,
  scaleIn: undefined,
  scaleOut: ZoomOut,
  bounceIn: undefined,
  bounceOut: undefined,
};

export function AnimatedText({
  entering = 'fadeIn',
  exiting,
  style,
  children,
  delay = 0,
  duration = 300,
}: AnimatedTextProps) {
  const getEnteringAnimation = () => {
    if (!entering) return undefined;
    const animation = enteringAnimations[entering];
    if (!animation) return undefined;
    
    let builder = animation.duration(duration);
    if (delay > 0) {
      builder = builder.delay(delay);
    }
    return builder;
  };

  const getExitingAnimation = () => {
    if (!exiting) return undefined;
    const animation = exitingAnimations[exiting];
    if (!animation) return undefined;
    
    return animation.duration(duration);
  };

  return (
    <AnimatedNativeText
      entering={getEnteringAnimation()}
      exiting={getExitingAnimation()}
      style={[styles.defaultText, style]}
    >
      {children}
    </AnimatedNativeText>
  );
}

const styles = StyleSheet.create({
  defaultText: {
    fontSize: 16,
    color: '#000',
  },
});
