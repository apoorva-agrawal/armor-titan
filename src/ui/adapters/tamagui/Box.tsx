import { YStack, XStack } from 'tamagui';
import type { BoxProps } from '../../primitives/types';
import { mapTokens } from './tokenMapper';

export function Box({
  padding,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  paddingHorizontal,
  paddingVertical,
  margin,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  marginHorizontal,
  marginVertical,
  backgroundColor,
  flex,
  flexDirection = 'column',
  flexWrap,
  justifyContent,
  alignItems,
  alignSelf,
  gap,
  rowGap,
  columnGap,
  borderRadius,
  borderWidth,
  borderColor,
  width,
  height,
  minWidth,
  minHeight,
  maxWidth,
  maxHeight,
  position,
  top,
  bottom,
  left,
  right,
  overflow,
  opacity,
  elevation,
  children,
  testID,
}: BoxProps) {
  const Stack = flexDirection === 'row' || flexDirection === 'row-reverse' ? XStack : YStack;

  return (
    <Stack
      padding={mapTokens.spacing(padding)}
      paddingTop={mapTokens.spacing(paddingTop)}
      paddingBottom={mapTokens.spacing(paddingBottom)}
      paddingLeft={mapTokens.spacing(paddingLeft)}
      paddingRight={mapTokens.spacing(paddingRight)}
      paddingHorizontal={mapTokens.spacing(paddingHorizontal)}
      paddingVertical={mapTokens.spacing(paddingVertical)}
      margin={mapTokens.spacing(margin)}
      marginTop={mapTokens.spacing(marginTop)}
      marginBottom={mapTokens.spacing(marginBottom)}
      marginLeft={mapTokens.spacing(marginLeft)}
      marginRight={mapTokens.spacing(marginRight)}
      marginHorizontal={mapTokens.spacing(marginHorizontal)}
      marginVertical={mapTokens.spacing(marginVertical)}
      backgroundColor={mapTokens.color(backgroundColor)}
      flex={flex}
      flexDirection={flexDirection}
      flexWrap={flexWrap}
      justifyContent={justifyContent}
      alignItems={alignItems}
      alignSelf={alignSelf}
      gap={mapTokens.spacing(gap)}
      rowGap={mapTokens.spacing(rowGap)}
      columnGap={mapTokens.spacing(columnGap)}
      borderRadius={mapTokens.radius(borderRadius)}
      borderWidth={borderWidth}
      borderColor={mapTokens.color(borderColor)}
      width={width}
      height={height}
      minWidth={minWidth}
      minHeight={minHeight}
      maxWidth={maxWidth}
      maxHeight={maxHeight}
      position={position}
      top={top}
      bottom={bottom}
      left={left}
      right={right}
      overflow={overflow}
      opacity={opacity}
      elevation={elevation}
      testID={testID}
    >
      {children}
    </Stack>
  );
}
