import { useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDecay,
  runOnJS,
} from 'react-native-reanimated';
import {
  Gesture,
  type GestureType,
} from 'react-native-gesture-handler';

export interface SwipeConfig {
  threshold?: number;
  velocityThreshold?: number;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
}

export function useSwipeGesture(config: SwipeConfig) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const threshold = config.threshold ?? 100;
  const velocityThreshold = config.velocityThreshold ?? 500;

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      const horizontalSwipe = Math.abs(event.translationX) > Math.abs(event.translationY);

      if (horizontalSwipe) {
        if (event.translationX > threshold || event.velocityX > velocityThreshold) {
          if (config.onSwipeRight) {
            runOnJS(config.onSwipeRight)();
          }
        } else if (event.translationX < -threshold || event.velocityX < -velocityThreshold) {
          if (config.onSwipeLeft) {
            runOnJS(config.onSwipeLeft)();
          }
        }
      } else {
        if (event.translationY > threshold || event.velocityY > velocityThreshold) {
          if (config.onSwipeDown) {
            runOnJS(config.onSwipeDown)();
          }
        } else if (event.translationY < -threshold || event.velocityY < -velocityThreshold) {
          if (config.onSwipeUp) {
            runOnJS(config.onSwipeUp)();
          }
        }
      }

      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return {
    gesture,
    animatedStyle,
    translateX,
    translateY,
  };
}

export interface DragConfig {
  clampX?: [number, number];
  clampY?: [number, number];
  onDragEnd?: (x: number, y: number) => void;
  rubberBand?: boolean;
}

export function useDragGesture(config?: DragConfig) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const clamp = (value: number, min: number, max: number) => {
    'worklet';
    return Math.min(Math.max(value, min), max);
  };

  const rubberBandClamp = (value: number, min: number, max: number) => {
    'worklet';
    if (value < min) {
      return min - Math.sqrt(min - value);
    }
    if (value > max) {
      return max + Math.sqrt(value - max);
    }
    return value;
  };

  const gesture = Gesture.Pan()
    .onStart(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
    })
    .onUpdate((event) => {
      let newX = startX.value + event.translationX;
      let newY = startY.value + event.translationY;

      if (config?.clampX) {
        newX = config.rubberBand
          ? rubberBandClamp(newX, config.clampX[0], config.clampX[1])
          : clamp(newX, config.clampX[0], config.clampX[1]);
      }
      if (config?.clampY) {
        newY = config.rubberBand
          ? rubberBandClamp(newY, config.clampY[0], config.clampY[1])
          : clamp(newY, config.clampY[0], config.clampY[1]);
      }

      translateX.value = newX;
      translateY.value = newY;
    })
    .onEnd((event) => {
      if (config?.clampX) {
        translateX.value = withSpring(
          clamp(translateX.value, config.clampX[0], config.clampX[1])
        );
      } else {
        translateX.value = withDecay({
          velocity: event.velocityX,
        });
      }

      if (config?.clampY) {
        translateY.value = withSpring(
          clamp(translateY.value, config.clampY[0], config.clampY[1])
        );
      } else {
        translateY.value = withDecay({
          velocity: event.velocityY,
        });
      }

      if (config?.onDragEnd) {
        runOnJS(config.onDragEnd)(translateX.value, translateY.value);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  const reset = useCallback(() => {
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
  }, [translateX, translateY]);

  return {
    gesture,
    animatedStyle,
    translateX,
    translateY,
    reset,
  };
}

export interface PinchConfig {
  minScale?: number;
  maxScale?: number;
  onPinchEnd?: (scale: number) => void;
}

export function usePinchGesture(config?: PinchConfig) {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const minScale = config?.minScale ?? 0.5;
  const maxScale = config?.maxScale ?? 3;

  const gesture = Gesture.Pinch()
    .onStart(() => {
      savedScale.value = scale.value;
    })
    .onUpdate((event) => {
      const newScale = savedScale.value * event.scale;
      scale.value = Math.min(Math.max(newScale, minScale), maxScale);
    })
    .onEnd(() => {
      if (config?.onPinchEnd) {
        runOnJS(config.onPinchEnd)(scale.value);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const reset = useCallback(() => {
    scale.value = withSpring(1);
    savedScale.value = 1;
  }, [scale, savedScale]);

  return {
    gesture,
    animatedStyle,
    scale,
    reset,
  };
}

export { Gesture, type GestureType };
