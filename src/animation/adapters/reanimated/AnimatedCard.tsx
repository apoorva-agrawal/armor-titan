import { useCallback } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  FadeIn,
  FadeOut,
  SlideInUp,
  SlideInDown,
  ZoomIn,
  type EntryExitAnimationFunction,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import type { AnimatedCardProps, AnimationPreset } from '../../types';

type AnimationBuilder = typeof FadeIn | EntryExitAnimationFunction;

const AnimatedPressableView = Animated.createAnimatedComponent(Pressable);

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
  scaleOut: undefined,
  bounceIn: undefined,
  bounceOut: undefined,
};

const elevationStyles = {
  1: {
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  2: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  3: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  4: {
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 16,
  },
};

export function AnimatedCard({
  onPress,
  elevated = true,
  elevationLevel = 2,
  entering,
  exiting,
  style,
  children,
  delay = 0,
  duration = 300,
  testID,
}: AnimatedCardProps) {
  const scale = useSharedValue(1);
  const shadowOpacity = useSharedValue(elevated ? elevationStyles[elevationLevel].shadowOpacity : 0);

  const triggerHaptic = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const handlePressIn = useCallback(() => {
    if (!onPress) return;
    scale.value = withSpring(0.98, {
      damping: 15,
      stiffness: 400,
    });
    shadowOpacity.value = withTiming(0.05, { duration: 100 });
  }, [scale, shadowOpacity, onPress]);

  const handlePressOut = useCallback(() => {
    if (!onPress) return;
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 400,
    });
    shadowOpacity.value = withTiming(
      elevated ? elevationStyles[elevationLevel].shadowOpacity : 0,
      { duration: 100 }
    );
  }, [scale, shadowOpacity, elevated, elevationLevel, onPress]);

  const handlePress = useCallback(() => {
    if (!onPress) return;
    runOnJS(triggerHaptic)();
    onPress();
  }, [onPress, triggerHaptic]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    shadowOpacity: shadowOpacity.value,
  }));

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

  const elevationStyle = elevated ? {
    ...elevationStyles[elevationLevel],
    shadowColor: '#000',
  } : {};

  return (
    <AnimatedPressableView
      onPress={onPress ? handlePress : undefined}
      onPressIn={onPress ? handlePressIn : undefined}
      onPressOut={onPress ? handlePressOut : undefined}
      entering={getEnteringAnimation()}
      exiting={getExitingAnimation()}
      style={[
        styles.card,
        elevationStyle,
        animatedStyle,
        style,
      ]}
      testID={testID}
    >
      {children}
    </AnimatedPressableView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
});
