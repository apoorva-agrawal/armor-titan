import { Image, XStack, Text } from 'tamagui';
import type { AvatarProps, ComponentSize } from '../../primitives/types';

const sizeMap: Record<ComponentSize, number> = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 72,
};

export function Avatar({
  source,
  fallback,
  size = 'md',
  circular = true,
  testID,
}: AvatarProps) {
  const dimension = sizeMap[size];
  const borderRadius = circular ? dimension / 2 : dimension * 0.2;
  const fontSize = dimension * 0.4;

  if (source?.uri) {
    return (
      <Image
        source={source}
        width={dimension}
        height={dimension}
        borderRadius={borderRadius}
        testID={testID}
      />
    );
  }

  const initials = fallback
    ? fallback
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  return (
    <XStack
      width={dimension}
      height={dimension}
      borderRadius={borderRadius}
      backgroundColor="$gray6"
      alignItems="center"
      justifyContent="center"
      testID={testID}
    >
      <Text fontSize={fontSize} fontWeight="600" color="$gray11">
        {initials}
      </Text>
    </XStack>
  );
}
