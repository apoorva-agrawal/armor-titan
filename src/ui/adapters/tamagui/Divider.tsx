import { Separator } from 'tamagui';
import type { DividerProps } from '../../primitives/types';
import { mapTokens } from './tokenMapper';

export function Divider({
  orientation = 'horizontal',
  color = '$borderColor',
  thickness = 1,
  margin,
}: DividerProps) {
  const isVertical = orientation === 'vertical';

  return (
    <Separator
      vertical={isVertical}
      borderColor={mapTokens.color(color)}
      borderWidth={thickness}
      margin={mapTokens.spacing(margin)}
      marginVertical={isVertical ? 0 : mapTokens.spacing(margin)}
      marginHorizontal={isVertical ? mapTokens.spacing(margin) : 0}
    />
  );
}
