import {
  Layout,
  LinearTransition,
  FadingTransition,
  SequencedTransition,
  JumpingTransition,
  CurvedTransition,
  EntryExitTransition,
  FadeIn,
  FadeOut,
  SlideInUp,
  SlideOutDown,
} from 'react-native-reanimated';

export const LayoutTransitions = {
  default: LinearTransition.duration(300),
  linear: (duration = 300) => LinearTransition.duration(duration),
  fading: (duration = 300) => FadingTransition.duration(duration),
  sequenced: (duration = 300) => SequencedTransition.duration(duration),
  jumping: (duration = 300) => JumpingTransition.duration(duration),
  curved: (duration = 300) => CurvedTransition.duration(duration),
};

export const CombinedTransitions = {
  fadeInSlideUp: EntryExitTransition.entering(FadeIn).exiting(FadeOut),
  slideUpFadeOut: EntryExitTransition.entering(SlideInUp).exiting(SlideOutDown),
};

export function createLayoutTransition(
  type: 'linear' | 'fading' | 'sequenced' | 'jumping' | 'curved' = 'linear',
  options?: {
    duration?: number;
    delay?: number;
  }
) {
  const duration = options?.duration ?? 300;
  const delay = options?.delay ?? 0;

  let transition;
  switch (type) {
    case 'fading':
      transition = FadingTransition.duration(duration);
      break;
    case 'sequenced':
      transition = SequencedTransition.duration(duration);
      break;
    case 'jumping':
      transition = JumpingTransition.duration(duration);
      break;
    case 'curved':
      transition = CurvedTransition.duration(duration);
      break;
    default:
      transition = LinearTransition.duration(duration);
  }

  if (delay > 0) {
    return transition.delay(delay);
  }
  return transition;
}

export function createStaggeredChildren(
  count: number,
  options?: {
    staggerMs?: number;
    baseDelay?: number;
    entering?: typeof FadeIn;
    duration?: number;
  }
) {
  const staggerMs = options?.staggerMs ?? 50;
  const baseDelay = options?.baseDelay ?? 0;
  const enteringAnimation = options?.entering ?? FadeIn;
  const duration = options?.duration ?? 300;

  return Array.from({ length: count }, (_, index) => ({
    entering: enteringAnimation.duration(duration).delay(baseDelay + index * staggerMs),
    index,
  }));
}

export { Layout };
