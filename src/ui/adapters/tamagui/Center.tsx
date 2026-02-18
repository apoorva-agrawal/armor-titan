import { YStack } from 'tamagui';
import type { ReactNode } from 'react';
import type { SpacingToken } from '../../primitives/types';
import { mapTokens } from './tokenMapper';

export interface CenterProps {
  flex?: number;
  padding?: SpacingToken;
  children?: ReactNode;
  testID?: string;
}

export function Center({
  flex,
  padding,
  children,
  testID,
}: CenterProps) {
  return (
    <YStack
      flex={flex}
      padding={mapTokens.spacing(padding)}
      alignItems="center"
      justifyContent="center"
      testID={testID}
    >
      {children}
    </YStack>
  );
}
