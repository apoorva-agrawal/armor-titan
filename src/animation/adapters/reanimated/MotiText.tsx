import { MotiText as MotiTextOriginal } from 'moti';
import { StyleSheet } from 'react-native';
import type { MotiTextProps } from '../../types';

export function MotiText({
  from,
  animate,
  exit,
  transition,
  exitTransition,
  style,
  children,
  delay,
  testID,
}: MotiTextProps) {
  const motiTransition = transition ? {
    type: transition.type ?? 'timing',
    duration: transition.duration,
    delay: delay ?? transition.delay,
    loop: transition.loop,
    repeat: transition.repeat,
    repeatReverse: transition.repeatReverse,
  } : undefined;

  return (
    <MotiTextOriginal
      from={from}
      animate={animate}
      exit={exit}
      transition={motiTransition as any}
      exitTransition={exitTransition as any}
      style={[styles.defaultText, style]}
      testID={testID}
    >
      {children}
    </MotiTextOriginal>
  );
}

const styles = StyleSheet.create({
  defaultText: {
    fontSize: 16,
    color: '#000',
  },
});
