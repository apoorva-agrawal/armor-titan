import { MotiView as MotiViewOriginal } from 'moti';
import type { MotiViewProps } from '../../types';

export function MotiView({
  from,
  animate,
  exit,
  transition,
  exitTransition,
  style,
  children,
  delay,
  testID,
}: MotiViewProps) {
  const motiTransition = transition ? {
    type: transition.type ?? 'timing',
    duration: transition.duration,
    delay: delay ?? transition.delay,
    loop: transition.loop,
    repeat: transition.repeat,
    repeatReverse: transition.repeatReverse,
  } : undefined;

  return (
    <MotiViewOriginal
      from={from}
      animate={animate}
      exit={exit}
      transition={motiTransition as any}
      exitTransition={exitTransition as any}
      style={style}
      testID={testID}
    >
      {children}
    </MotiViewOriginal>
  );
}
