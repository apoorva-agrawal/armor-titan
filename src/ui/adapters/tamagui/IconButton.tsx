import { Button as TamaguiButton } from 'tamagui';
import type { IconButtonProps, ComponentSize } from '../../primitives/types';

const sizeStyles: Record<ComponentSize, { size: number; iconSize: number }> = {
  xs: { size: 28, iconSize: 14 },
  sm: { size: 36, iconSize: 18 },
  md: { size: 44, iconSize: 22 },
  lg: { size: 52, iconSize: 26 },
  xl: { size: 60, iconSize: 30 },
};

const colorMap = {
  primary: { bg: '$blue9', border: '$blue9' },
  secondary: { bg: '$gray9', border: '$gray9' },
  success: { bg: '$green9', border: '$green9' },
  danger: { bg: '$red9', border: '$red9' },
  warning: { bg: '$yellow9', border: '$yellow9' },
} as const;

export function IconButton({
  icon,
  variant = 'solid',
  size = 'md',
  color = 'primary',
  disabled = false,
  onPress,
  accessibilityLabel,
  testID,
}: IconButtonProps) {
  const sizeStyle = sizeStyles[size];
  const colorStyle = colorMap[color];

  const getVariantStyles = () => {
    switch (variant) {
      case 'outlined':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colorStyle.border,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          borderWidth: 0,
        };
      case 'solid':
      default:
        return {
          backgroundColor: colorStyle.bg,
          borderWidth: 0,
        };
    }
  };

  const variantStyles = getVariantStyles();

  return (
    <TamaguiButton
      width={sizeStyle.size}
      height={sizeStyle.size}
      padding={0}
      borderRadius={sizeStyle.size / 2}
      disabled={disabled}
      opacity={disabled ? 0.5 : 1}
      pressStyle={{ opacity: 0.8 }}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      {...variantStyles}
    >
      {icon}
    </TamaguiButton>
  );
}
