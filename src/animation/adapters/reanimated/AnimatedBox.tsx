import Animated, {
  FadeIn,
  FadeOut,
  SlideInUp,
  SlideInDown,
  SlideInLeft,
  SlideInRight,
  SlideOutUp,
  SlideOutDown,
  SlideOutLeft,
  SlideOutRight,
  ZoomIn,
  ZoomOut,
  BounceIn,
  BounceOut,
  FadeInUp,
  FadeInDown,
  FadeOutUp,
  FadeOutDown,
  type EntryExitAnimationFunction,
} from 'react-native-reanimated';
import type { AnimatedViewProps, AnimationPreset } from '../../types';

type AnimationBuilder = typeof FadeIn | EntryExitAnimationFunction;

const enteringAnimations: Record<AnimationPreset, AnimationBuilder | undefined> = {
  fadeIn: FadeIn,
  fadeOut: undefined,
  slideUp: SlideInUp,
  slideDown: SlideInDown,
  slideLeft: SlideInLeft,
  slideRight: SlideInRight,
  scaleIn: ZoomIn,
  scaleOut: undefined,
  bounceIn: BounceIn,
  bounceOut: undefined,
};

const exitingAnimations: Record<AnimationPreset, AnimationBuilder | undefined> = {
  fadeIn: undefined,
  fadeOut: FadeOut,
  slideUp: SlideOutUp,
  slideDown: SlideOutDown,
  slideLeft: SlideOutLeft,
  slideRight: SlideOutRight,
  scaleIn: undefined,
  scaleOut: ZoomOut,
  bounceIn: undefined,
  bounceOut: BounceOut,
};

export function AnimatedBox({
  entering,
  exiting,
  style,
  children,
  delay = 0,
  duration = 300,
  testID,
}: AnimatedViewProps) {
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
    <Animated.View
      entering={getEnteringAnimation()}
      exiting={getExitingAnimation()}
      style={style}
      testID={testID}
    >
      {children}
    </Animated.View>
  );
}

export const combinedEnteringAnimations = {
  fadeInUp: FadeInUp,
  fadeInDown: FadeInDown,
};

export const combinedExitingAnimations = {
  fadeOutUp: FadeOutUp,
  fadeOutDown: FadeOutDown,
};
