import { useEffect, useState } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { StyleSheet, View, LayoutChangeEvent } from 'react-native';

type ColorPreset = 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
type SizePreset = 'sm' | 'md' | 'lg';

const colorPresets: Record<ColorPreset, string> = {
  primary: '#3B82F6',
  secondary: '#6B7280',
  success: '#22C55E',
  danger: '#EF4444',
  warning: '#F59E0B',
};

const sizePresets: Record<SizePreset, number> = {
  sm: 4,
  md: 8,
  lg: 12,
};

export interface AnimatedProgressProps {
  value: number;
  max?: number;
  height?: number;
  size?: SizePreset;
  backgroundColor?: string;
  progressColor?: string;
  color?: ColorPreset;
  borderRadius?: number;
  duration?: number;
}

export function AnimatedProgress({
  value,
  max = 100,
  height,
  size = 'md',
  backgroundColor = '#E5E7EB',
  progressColor,
  color,
  borderRadius,
  duration = 500,
}: AnimatedProgressProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const progress = useSharedValue(0);
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const resolvedHeight = height ?? sizePresets[size];
  const resolvedProgressColor = progressColor ?? (color ? colorPresets[color] : colorPresets.primary);
  const resolvedBorderRadius = borderRadius ?? resolvedHeight / 2;

  useEffect(() => {
    progress.value = withTiming(percentage, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
  }, [percentage, duration, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: (progress.value / 100) * containerWidth,
  }));

  const handleLayout = (e: LayoutChangeEvent) => {
    setContainerWidth(e.nativeEvent.layout.width);
  };

  return (
    <View
      onLayout={handleLayout}
      style={[
        styles.container,
        {
          height: resolvedHeight,
          backgroundColor,
          borderRadius: resolvedBorderRadius,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.progress,
          {
            backgroundColor: resolvedProgressColor,
            borderRadius: resolvedBorderRadius,
          },
          animatedStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
  },
});
