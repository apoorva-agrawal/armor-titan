import { YStack } from 'tamagui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ReactNode } from 'react';
import type { ColorToken } from '../../primitives/types';
import { mapTokens } from './tokenMapper';

export interface SafeAreaViewProps {
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  backgroundColor?: ColorToken;
  flex?: number;
  children?: ReactNode;
  testID?: string;
}

export function SafeAreaView({
  edges = ['top', 'bottom', 'left', 'right'],
  backgroundColor = '$background',
  flex = 1,
  children,
  testID,
}: SafeAreaViewProps) {
  const insets = useSafeAreaInsets();

  return (
    <YStack
      flex={flex}
      backgroundColor={mapTokens.color(backgroundColor)}
      paddingTop={edges.includes('top') ? insets.top : 0}
      paddingBottom={edges.includes('bottom') ? insets.bottom : 0}
      paddingLeft={edges.includes('left') ? insets.left : 0}
      paddingRight={edges.includes('right') ? insets.right : 0}
      testID={testID}
    >
      {children}
    </YStack>
  );
}
