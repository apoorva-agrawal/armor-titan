import { useEffect, useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
  cancelAnimation,
  type SharedValue,
} from 'react-native-reanimated';
import type { AnimationConfig, SpringConfig, EasingType } from '../../types';

const easingMap: Record<EasingType, ReturnType<typeof Easing.bezier> | typeof Easing.linear> = {
  linear: Easing.linear,
  ease: Easing.ease,
  'ease-in': Easing.in(Easing.ease),
  'ease-out': Easing.out(Easing.ease),
  'ease-in-out': Easing.inOut(Easing.ease),
  spring: Easing.elastic(1),
};

export function useAnimatedValue(initialValue: number): SharedValue<number> {
  return useSharedValue(initialValue);
}

export function useAnimatedOpacity(
  isVisible: boolean,
  config?: AnimationConfig
) {
  const opacity = useSharedValue(isVisible ? 1 : 0);

  useEffect(() => {
    const targetValue = isVisible ? 1 : 0;
    if (config?.delay) {
      opacity.value = withDelay(
        config.delay,
        withTiming(targetValue, {
          duration: config?.duration ?? 300,
          easing: easingMap[config?.easing ?? 'ease-in-out'],
        })
      );
    } else {
      opacity.value = withTiming(targetValue, {
        duration: config?.duration ?? 300,
        easing: easingMap[config?.easing ?? 'ease-in-out'],
      });
    }
  }, [isVisible, config?.duration, config?.delay, config?.easing, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const show = useCallback(() => {
    opacity.value = withTiming(1, {
      duration: config?.duration ?? 300,
    });
  }, [opacity, config?.duration]);

  const hide = useCallback(() => {
    opacity.value = withTiming(0, {
      duration: config?.duration ?? 300,
    });
  }, [opacity, config?.duration]);

  return {
    opacity,
    animatedStyle,
    show,
    hide,
  };
}

export function useAnimatedScale(
  initialScale = 1,
  config?: AnimationConfig & { useSpring?: boolean }
) {
  const scale = useSharedValue(initialScale);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const setScale = useCallback((newScale: number) => {
    if (config?.useSpring !== false) {
      scale.value = withSpring(newScale, {
        damping: 15,
        stiffness: 150,
      });
    } else {
      scale.value = withTiming(newScale, {
        duration: config?.duration ?? 300,
        easing: easingMap[config?.easing ?? 'ease-out'],
      });
    }
  }, [scale, config?.useSpring, config?.duration, config?.easing]);

  const pulse = useCallback((targetScale = 1.1, count = 1) => {
    scale.value = withRepeat(
      withSequence(
        withSpring(targetScale, { damping: 10, stiffness: 200 }),
        withSpring(initialScale, { damping: 10, stiffness: 200 })
      ),
      count,
      false
    );
  }, [scale, initialScale]);

  return {
    scale,
    animatedStyle,
    setScale,
    pulse,
  };
}

export function useAnimatedTranslate(
  initialX = 0,
  initialY = 0,
  config?: AnimationConfig & { useSpring?: boolean }
) {
  const translateX = useSharedValue(initialX);
  const translateY = useSharedValue(initialY);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  const moveTo = useCallback((x: number, y: number) => {
    if (config?.useSpring !== false) {
      translateX.value = withSpring(x, { damping: 15, stiffness: 150 });
      translateY.value = withSpring(y, { damping: 15, stiffness: 150 });
    } else {
      translateX.value = withTiming(x, {
        duration: config?.duration ?? 300,
        easing: easingMap[config?.easing ?? 'ease-out'],
      });
      translateY.value = withTiming(y, {
        duration: config?.duration ?? 300,
        easing: easingMap[config?.easing ?? 'ease-out'],
      });
    }
  }, [translateX, translateY, config?.useSpring, config?.duration, config?.easing]);

  const reset = useCallback(() => {
    translateX.value = withSpring(initialX);
    translateY.value = withSpring(initialY);
  }, [translateX, translateY, initialX, initialY]);

  return {
    translateX,
    translateY,
    animatedStyle,
    moveTo,
    reset,
  };
}

export function useAnimatedRotate(
  initialDegrees = 0,
  config?: AnimationConfig
) {
  const rotation = useSharedValue(initialDegrees);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const rotateTo = useCallback((degrees: number) => {
    rotation.value = withTiming(degrees, {
      duration: config?.duration ?? 300,
      easing: easingMap[config?.easing ?? 'ease-out'],
    });
  }, [rotation, config?.duration, config?.easing]);

  const spin = useCallback((fullRotations = 1, duration = 1000) => {
    rotation.value = withRepeat(
      withTiming(rotation.value + 360 * fullRotations, {
        duration,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, [rotation]);

  const stopSpin = useCallback(() => {
    cancelAnimation(rotation);
  }, [rotation]);

  return {
    rotation,
    animatedStyle,
    rotateTo,
    spin,
    stopSpin,
  };
}

export function useAnimatedColor(
  initialColor: string,
  config?: AnimationConfig
) {
  const progress = useSharedValue(0);
  const fromColor = useSharedValue(initialColor);
  const toColor = useSharedValue(initialColor);

  const animateTo = useCallback((color: string) => {
    fromColor.value = toColor.value;
    toColor.value = color;
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: config?.duration ?? 300,
      easing: easingMap[config?.easing ?? 'ease-out'],
    });
  }, [fromColor, toColor, progress, config?.duration, config?.easing]);

  return {
    progress,
    fromColor,
    toColor,
    animateTo,
  };
}

export function useShake(config?: { intensity?: number; duration?: number }) {
  const translateX = useSharedValue(0);
  const intensity = config?.intensity ?? 10;
  const duration = config?.duration ?? 400;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const shake = useCallback(() => {
    const shakeSequence = withSequence(
      withTiming(intensity, { duration: duration / 8 }),
      withTiming(-intensity, { duration: duration / 4 }),
      withTiming(intensity * 0.8, { duration: duration / 4 }),
      withTiming(-intensity * 0.6, { duration: duration / 4 }),
      withTiming(0, { duration: duration / 8 })
    );
    translateX.value = shakeSequence;
  }, [translateX, intensity, duration]);

  return {
    animatedStyle,
    shake,
  };
}

export function usePulse(config?: { minScale?: number; maxScale?: number; duration?: number }) {
  const scale = useSharedValue(1);
  const minScale = config?.minScale ?? 0.95;
  const maxScale = config?.maxScale ?? 1.05;
  const duration = config?.duration ?? 1000;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const startPulse = useCallback(() => {
    scale.value = withRepeat(
      withSequence(
        withTiming(maxScale, { duration: duration / 2, easing: Easing.inOut(Easing.ease) }),
        withTiming(minScale, { duration: duration / 2, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, [scale, minScale, maxScale, duration]);

  const stopPulse = useCallback(() => {
    cancelAnimation(scale);
    scale.value = withTiming(1, { duration: 200 });
  }, [scale]);

  return {
    animatedStyle,
    startPulse,
    stopPulse,
  };
}

export function useSpringConfig(config?: SpringConfig) {
  return {
    damping: config?.damping ?? 15,
    stiffness: config?.stiffness ?? 150,
    mass: config?.mass ?? 1,
    overshootClamping: config?.overshootClamping ?? false,
    restDisplacementThreshold: config?.restDisplacementThreshold ?? 0.01,
    restSpeedThreshold: config?.restSpeedThreshold ?? 2,
  };
}

export { useAnimatedStyle, withTiming, withSpring, withDelay, withRepeat, withSequence };
