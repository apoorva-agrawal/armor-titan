import { Switch as TamaguiSwitch } from 'tamagui';
import type { SwitchProps } from '../../primitives/types';

const sizeStyles = {
  sm: { width: 36, height: 20, thumbSize: 16 },
  md: { width: 44, height: 24, thumbSize: 20 },
  lg: { width: 52, height: 28, thumbSize: 24 },
} as const;

export function Switch({
  value,
  onValueChange,
  disabled = false,
  size = 'md',
  testID,
}: SwitchProps) {
  const sizeStyle = sizeStyles[size];

  return (
    <TamaguiSwitch
      checked={value}
      onCheckedChange={onValueChange}
      disabled={disabled}
      opacity={disabled ? 0.5 : 1}
      width={sizeStyle.width}
      height={sizeStyle.height}
      backgroundColor={value ? '$blue9' : '$gray6'}
      borderRadius={sizeStyle.height / 2}
      testID={testID}
    >
      <TamaguiSwitch.Thumb
        width={sizeStyle.thumbSize}
        height={sizeStyle.thumbSize}
        borderRadius={sizeStyle.thumbSize / 2}
        backgroundColor="white"
      />
    </TamaguiSwitch>
  );
}
