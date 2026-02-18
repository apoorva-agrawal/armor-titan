import { YStack } from 'tamagui';
import type { CardProps } from '../../primitives/types';
import { mapTokens } from './tokenMapper';

export function Card({
  padding = '$4',
  margin,
  backgroundColor = '$background',
  borderRadius = 'lg',
  bordered = true,
  elevated = false,
  elevationLevel = 2,
  onPress,
  children,
  testID,
}: CardProps) {
  const elevationValue = elevated ? elevationLevel : undefined;

  if (onPress) {
    return (
      <YStack
        padding={mapTokens.spacing(padding)}
        margin={mapTokens.spacing(margin)}
        backgroundColor={mapTokens.color(backgroundColor)}
        borderRadius={mapTokens.radius(borderRadius)}
        borderWidth={bordered ? 1 : 0}
        borderColor="$borderColor"
        pressStyle={{ scale: 0.98, opacity: 0.9 }}
        onPress={onPress}
        elevation={elevationValue}
        testID={testID}
      >
        {children}
      </YStack>
    );
  }

  return (
    <YStack
      padding={mapTokens.spacing(padding)}
      margin={mapTokens.spacing(margin)}
      backgroundColor={mapTokens.color(backgroundColor)}
      borderRadius={mapTokens.radius(borderRadius)}
      borderWidth={bordered ? 1 : 0}
      borderColor="$borderColor"
      elevation={elevationValue}
      testID={testID}
    >
      {children}
    </YStack>
  );
}
