import { XStack, Text } from 'tamagui';
import type { BadgeProps } from '../../primitives/types';

const colorMap = {
  primary: { solid: '$blue9', subtle: '$blue3', text: '$blue11' },
  secondary: { solid: '$gray9', subtle: '$gray3', text: '$gray11' },
  success: { solid: '$green9', subtle: '$green3', text: '$green11' },
  danger: { solid: '$red9', subtle: '$red3', text: '$red11' },
  warning: { solid: '$yellow9', subtle: '$yellow3', text: '$yellow11' },
  info: { solid: '$blue9', subtle: '$blue3', text: '$blue11' },
} as const;

const sizeStyles = {
  sm: { paddingHorizontal: 6, paddingVertical: 2, fontSize: 10 },
  md: { paddingHorizontal: 8, paddingVertical: 3, fontSize: 12 },
  lg: { paddingHorizontal: 10, paddingVertical: 4, fontSize: 14 },
} as const;

export function Badge({
  variant = 'solid',
  color = 'primary',
  size = 'md',
  children,
  testID,
}: BadgeProps) {
  const colorStyle = colorMap[color];
  const sizeStyle = sizeStyles[size];

  const getStyles = () => {
    switch (variant) {
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colorStyle.solid,
          textColor: colorStyle.solid,
        };
      case 'subtle':
        return {
          backgroundColor: colorStyle.subtle,
          borderWidth: 0,
          textColor: colorStyle.text,
        };
      case 'solid':
      default:
        return {
          backgroundColor: colorStyle.solid,
          borderWidth: 0,
          textColor: 'white',
        };
    }
  };

  const styles = getStyles();

  return (
    <XStack
      alignItems="center"
      justifyContent="center"
      paddingHorizontal={sizeStyle.paddingHorizontal}
      paddingVertical={sizeStyle.paddingVertical}
      borderRadius={999}
      backgroundColor={styles.backgroundColor}
      borderWidth={styles.borderWidth}
      borderColor={styles.borderColor}
      testID={testID}
    >
      <Text
        fontSize={sizeStyle.fontSize}
        fontWeight="600"
        color={styles.textColor}
      >
        {children}
      </Text>
    </XStack>
  );
}
