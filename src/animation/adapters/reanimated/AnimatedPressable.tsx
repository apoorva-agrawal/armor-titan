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
  ZoomIn,
  type EntryExitAnimationFunction,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import type { AnimatedPressableProps, AnimationPreset } from '../../types';

type AnimationBuilder = typeof FadeIn | EntryExitAnimationFunction;

const AnimatedPressableView = Animated.createAnimatedComponent(Pressable);

const enteringAnimations: Record<AnimationPreset, AnimationBuilder | undefined> = {
  fadeIn: FadeIn,
  fadeOut: undefined,
  slideUp: SlideInUp,
  slideDown: undefined,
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

export function AnimatedPressable({
  onPress,
  onLongPress,
  onPressIn,
  onPressOut,
  disabled = false,
  scaleOnPress = 0.97,
  opacityOnPress = 0.9,
  entering,
  exiting,
  style,
  children,
  delay = 0,
  duration = 300,
  testID,
}: AnimatedPressableProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const triggerHaptic = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(scaleOnPress, {
      damping: 15,
      stiffness: 400,
    });
    opacity.value = withTiming(opacityOnPress, { duration: 100 });
    onPressIn?.();
  }, [scale, opacity, scaleOnPress, opacityOnPress, onPressIn]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 400,
    });
    opacity.value = withTiming(1, { duration: 100 });
    onPressOut?.();
  }, [scale, opacity, onPressOut]);

  const handlePress = useCallback(() => {
    runOnJS(triggerHaptic)();
    onPress?.();
  }, [onPress, triggerHaptic]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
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

  return (
    <AnimatedPressableView
      onPress={disabled ? undefined : handlePress}
      onLongPress={disabled ? undefined : onLongPress}
      onPressIn={disabled ? undefined : handlePressIn}
      onPressOut={disabled ? undefined : handlePressOut}
      entering={getEnteringAnimation()}
      exiting={getExitingAnimation()}
      style={[
        styles.pressable,
        animatedStyle,
        disabled && styles.disabled,
        style,
      ]}
      testID={testID}
    >
      {children}
    </AnimatedPressableView>
  );
}

const styles = StyleSheet.create({
  pressable: {
    cursor: 'pointer',
  },
  disabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});
