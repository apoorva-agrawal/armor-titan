import { Input as TamaguiInput, Label, YStack, XStack, SizableText } from 'tamagui';
import type { InputProps, ComponentSize } from '../../primitives/types';
import type { FontSizeTokens, SizeTokens } from 'tamagui';

const sizeStyles: Record<ComponentSize, { height: number; fontSize: SizeTokens; paddingHorizontal: number }> = {
  xs: { height: 32, fontSize: '$1', paddingHorizontal: 8 },
  sm: { height: 38, fontSize: '$2', paddingHorizontal: 10 },
  md: { height: 44, fontSize: '$3', paddingHorizontal: 12 },
  lg: { height: 52, fontSize: '$4', paddingHorizontal: 14 },
  xl: { height: 60, fontSize: '$5', paddingHorizontal: 16 },
};

const labelSizeMap: Record<ComponentSize, FontSizeTokens> = {
  xs: '$1',
  sm: '$1',
  md: '$2',
  lg: '$3',
  xl: '$4',
};

export function Input({
  placeholder,
  value,
  defaultValue,
  onChangeText,
  onFocus,
  onBlur,
  onSubmitEditing,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  autoCorrect = true,
  autoComplete,
  multiline = false,
  numberOfLines,
  maxLength,
  editable = true,
  size = 'md',
  error = false,
  errorMessage,
  label,
  leftIcon,
  rightIcon,
  testID,
}: InputProps) {
  const sizeStyle = sizeStyles[size];

  const inputElement = (
    <XStack
      alignItems="center"
      backgroundColor="$background"
      borderWidth={1}
      borderColor={error ? '$red9' : '$borderColor'}
      borderRadius={8}
      paddingHorizontal={sizeStyle.paddingHorizontal}
      height={multiline ? undefined : sizeStyle.height}
      minHeight={multiline ? sizeStyle.height * (numberOfLines || 3) : undefined}
      opacity={editable ? 1 : 0.6}
      focusStyle={{
        borderColor: error ? '$red9' : '$blue9',
        borderWidth: 2,
      }}
    >
      {leftIcon && (
        <XStack marginRight="$2" opacity={0.6}>
          {leftIcon}
        </XStack>
      )}
      <TamaguiInput
        flex={1}
        placeholder={placeholder}
        placeholderTextColor="$placeholderColor"
        value={value}
        defaultValue={defaultValue}
        onChangeText={onChangeText}
        onFocus={onFocus}
        onBlur={onBlur}
        onSubmitEditing={onSubmitEditing}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        autoComplete={autoComplete}
        multiline={multiline}
        numberOfLines={numberOfLines}
        maxLength={maxLength}
        disabled={!editable}
        size={sizeStyle.fontSize}
        height="100%"
        borderWidth={0}
        backgroundColor="transparent"
        color="$color"
        testID={testID}
      />
      {rightIcon && (
        <XStack marginLeft="$2" opacity={0.6}>
          {rightIcon}
        </XStack>
      )}
    </XStack>
  );

  if (label || errorMessage) {
    return (
      <YStack gap="$1">
        {label && (
          <Label size={labelSizeMap[size]} color="$color" fontWeight="500">
            {label}
          </Label>
        )}
        {inputElement}
        {error && errorMessage && (
          <SizableText size={labelSizeMap[size]} color="$red9">
            {errorMessage}
          </SizableText>
        )}
      </YStack>
    );
  }

  return inputElement;
}
