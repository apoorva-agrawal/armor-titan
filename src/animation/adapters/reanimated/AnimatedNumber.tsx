import { useEffect, useState, useCallback } from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import {
  useSharedValue,
  useAnimatedReaction,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';

export interface AnimatedNumberProps {
  value: number;
  duration?: number;
  formatValue?: (value: number) => string;
  format?: (value: number) => string;
  style?: TextStyle;
  fontSize?: number;
  fontWeight?: TextStyle['fontWeight'];
  color?: string;
  testID?: string;
}

export function AnimatedNumber({
  value,
  duration = 500,
  formatValue,
  format,
  style,
  fontSize,
  fontWeight,
  color,
  testID,
}: AnimatedNumberProps) {
  const formatter = format || formatValue || ((v: number) => Math.round(v).toString());
  const animatedValue = useSharedValue(value);
  const [displayText, setDisplayText] = useState(() => formatter(value));

  const updateDisplayText = useCallback((v: number) => {
    setDisplayText(formatter(v));
  }, [formatter]);

  useEffect(() => {
    animatedValue.value = withTiming(value, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
  }, [value, duration, animatedValue]);

  useAnimatedReaction(
    () => Math.round(animatedValue.value),
    (current, previous) => {
      if (current !== previous) {
        runOnJS(updateDisplayText)(current);
      }
    },
    [updateDisplayText]
  );

  const dynamicStyle: TextStyle = {
    ...(fontSize !== undefined && { fontSize }),
    ...(fontWeight !== undefined && { fontWeight }),
    ...(color !== undefined && { color }),
  };

  return (
    <Text style={[styles.text, dynamicStyle, style]} testID={testID}>
      {displayText}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    color: '#000',
  },
});
