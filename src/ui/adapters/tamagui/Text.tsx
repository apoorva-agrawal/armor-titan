import { SizableText } from 'tamagui';
import type { TextProps, FontWeight, TextSize } from '../../primitives/types';
import { mapTokens } from './tokenMapper';
import type { FontSizeTokens } from 'tamagui';

const fontWeightMap: Record<FontWeight, 400 | 500 | 600 | 700> = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const fontSizeMap: Record<TextSize, FontSizeTokens> = {
  xs: '$1',
  sm: '$2',
  md: '$3',
  lg: '$4',
  xl: '$5',
  '2xl': '$6',
  '3xl': '$7',
  '4xl': '$8',
};

export function Text({
  size = 'md',
  weight = 'normal',
  color,
  textAlign,
  numberOfLines,
  selectable,
  textDecorationLine,
  textTransform,
  letterSpacing,
  lineHeight,
  children,
  testID,
}: TextProps) {
  return (
    <SizableText
      size={fontSizeMap[size]}
      fontWeight={fontWeightMap[weight]}
      color={mapTokens.color(color)}
      textAlign={textAlign}
      numberOfLines={numberOfLines}
      selectable={selectable}
      textDecorationLine={textDecorationLine}
      textTransform={textTransform}
      letterSpacing={letterSpacing}
      lineHeight={lineHeight}
      testID={testID}
    >
      {children}
    </SizableText>
  );
}
