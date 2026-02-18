import { XStack, YStack, Text } from 'tamagui';
import type { ProgressProps } from '../../primitives/types';

const sizeStyles = {
  sm: { height: 4, fontSize: 10 },
  md: { height: 8, fontSize: 12 },
  lg: { height: 12, fontSize: 14 },
} as const;

const colorMap = {
  primary: '$blue9',
  secondary: '$gray9',
  success: '$green9',
  danger: '$red9',
  warning: '$yellow9',
} as const;

export function Progress({
  value,
  max = 100,
  size = 'md',
  color = 'primary',
  showLabel = false,
  testID,
}: ProgressProps) {
  const sizeStyle = sizeStyles[size];
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <YStack gap="$1" testID={testID}>
      <XStack
        width="100%"
        height={sizeStyle.height}
        backgroundColor="$gray4"
        borderRadius={sizeStyle.height / 2}
        overflow="hidden"
      >
        <XStack
          width={`${percentage}%`}
          height="100%"
          backgroundColor={colorMap[color]}
          borderRadius={sizeStyle.height / 2}
        />
      </XStack>
      {showLabel && (
        <Text fontSize={sizeStyle.fontSize} color="$gray11" textAlign="right">
          {Math.round(percentage)}%
        </Text>
      )}
    </YStack>
  );
}
