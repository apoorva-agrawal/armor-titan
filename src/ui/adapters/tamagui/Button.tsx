import { Button as TamaguiButton, Spinner, XStack, SizableText } from 'tamagui';
import type { ButtonProps, ComponentSize } from '../../primitives/types';
import type { FontSizeTokens } from 'tamagui';

const sizeStyles: Record<ComponentSize, { height: number; paddingHorizontal: number; fontSize: FontSizeTokens }> = {
  xs: { height: 28, paddingHorizontal: 8, fontSize: '$1' },
  sm: { height: 36, paddingHorizontal: 12, fontSize: '$2' },
  md: { height: 44, paddingHorizontal: 16, fontSize: '$3' },
  lg: { height: 52, paddingHorizontal: 20, fontSize: '$4' },
  xl: { height: 60, paddingHorizontal: 24, fontSize: '$5' },
};

const colorMap = {
  primary: { bg: '$blue9', text: 'white', border: '$blue9', hoverBg: '$blue10' },
  secondary: { bg: '$gray9', text: 'white', border: '$gray9', hoverBg: '$gray10' },
  success: { bg: '$green9', text: 'white', border: '$green9', hoverBg: '$green10' },
  danger: { bg: '$red9', text: 'white', border: '$red9', hoverBg: '$red10' },
  warning: { bg: '$yellow9', text: 'black', border: '$yellow9', hoverBg: '$yellow10' },
} as const;

export function Button({
  variant = 'solid',
  size = 'md',
  color = 'primary',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  iconPosition = 'left',
  onPress,
  children,
  testID,
}: ButtonProps) {
  const sizeStyle = sizeStyles[size];
  const colorStyle = colorMap[color];

  const getVariantStyles = () => {
    switch (variant) {
      case 'outlined':
        return {
          backgroundColor: 'transparent' as const,
          borderWidth: 1,
          borderColor: colorStyle.border,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent' as const,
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
  const isDisabled = disabled || loading;
  const textColor = variant === 'solid' ? colorStyle.text : colorStyle.bg;

  const renderContent = () => {
    if (loading) {
      return (
        <XStack alignItems="center" justifyContent="center" gap="$2">
          <Spinner size="small" color={textColor} />
          <SizableText size={sizeStyle.fontSize} fontWeight="600" color={textColor}>
            {children}
          </SizableText>
        </XStack>
      );
    }

    if (icon) {
      return (
        <XStack alignItems="center" justifyContent="center" gap="$2">
          {iconPosition === 'left' && icon}
          <SizableText size={sizeStyle.fontSize} fontWeight="600" color={textColor}>
            {children}
          </SizableText>
          {iconPosition === 'right' && icon}
        </XStack>
      );
    }

    return (
      <SizableText size={sizeStyle.fontSize} fontWeight="600" color={textColor}>
        {children}
      </SizableText>
    );
  };

  return (
    <TamaguiButton
      height={sizeStyle.height}
      paddingHorizontal={sizeStyle.paddingHorizontal}
      borderRadius={8}
      width={fullWidth ? '100%' : undefined}
      disabled={isDisabled}
      opacity={isDisabled ? 0.5 : 1}
      pressStyle={{ opacity: 0.8 }}
      onPress={onPress}
      testID={testID}
      {...variantStyles}
    >
      {renderContent()}
    </TamaguiButton>
  );
}
