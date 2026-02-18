import { YStack } from 'tamagui';
import type { SkeletonProps } from '../../primitives/types';
import { mapTokens } from './tokenMapper';

export function Skeleton({
  width = '100%',
  height = 20,
  borderRadius = 'md',
}: SkeletonProps) {
  return (
    <YStack
      width={width}
      height={height}
      borderRadius={mapTokens.radius(borderRadius)}
      backgroundColor="$gray4"
      opacity={0.7}
    />
  );
}
