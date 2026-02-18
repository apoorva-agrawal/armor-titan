import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  SlideInLeft,
  SlideInRight,
} from 'react-native-reanimated';
import type { AnimatedListItemProps } from '../../types';

export function AnimatedListItem({
  children,
  index,
  staggerDelay = 50,
  entering = 'fadeIn',
  style,
  duration = 300,
  testID,
}: AnimatedListItemProps) {
  const getEnteringAnimation = () => {
    const baseDelay = index * staggerDelay;
    
    switch (entering) {
      case 'fadeIn':
        return FadeIn.duration(duration).delay(baseDelay);
      case 'slideUp':
        return FadeInUp.duration(duration).delay(baseDelay);
      case 'slideDown':
        return FadeInDown.duration(duration).delay(baseDelay);
      case 'slideLeft':
        return SlideInLeft.duration(duration).delay(baseDelay);
      case 'slideRight':
        return SlideInRight.duration(duration).delay(baseDelay);
      default:
        return FadeIn.duration(duration).delay(baseDelay);
    }
  };

  return (
    <Animated.View
      entering={getEnteringAnimation()}
      style={style}
      testID={testID}
    >
      {children}
    </Animated.View>
  );
}
