import { H1, H2, H3, H4, H5, H6 } from 'tamagui';
import type { HeadingProps, HeadingLevel } from '../../primitives/types';
import { mapTokens } from './tokenMapper';

const headingComponents: Record<HeadingLevel, typeof H1> = {
  1: H1,
  2: H2,
  3: H3,
  4: H4,
  5: H5,
  6: H6,
};

export function Heading({
  level = 2,
  color,
  textAlign,
  children,
  testID,
}: HeadingProps) {
  const HeadingComponent = headingComponents[level];

  return (
    <HeadingComponent
      color={mapTokens.color(color)}
      textAlign={textAlign}
      testID={testID}
    >
      {children}
    </HeadingComponent>
  );
}
