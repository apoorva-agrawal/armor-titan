import type { ReactNode } from 'react';

export type SpacingToken =
  | '$0'
  | '$1'
  | '$2'
  | '$3'
  | '$4'
  | '$5'
  | '$6'
  | '$7'
  | '$8'
  | '$9'
  | '$10';

export type ColorToken =
  | '$background'
  | '$backgroundHover'
  | '$backgroundPress'
  | '$backgroundFocus'
  | '$color'
  | '$colorHover'
  | '$colorPress'
  | '$colorFocus'
  | '$borderColor'
  | '$borderColorHover'
  | '$borderColorFocus'
  | '$borderColorPress'
  | '$placeholderColor'
  | '$gray1'
  | '$gray2'
  | '$gray3'
  | '$gray4'
  | '$gray5'
  | '$gray6'
  | '$gray7'
  | '$gray8'
  | '$gray9'
  | '$gray10'
  | '$gray11'
  | '$gray12'
  | '$blue1'
  | '$blue2'
  | '$blue3'
  | '$blue4'
  | '$blue5'
  | '$blue6'
  | '$blue7'
  | '$blue8'
  | '$blue9'
  | '$blue10'
  | '$blue11'
  | '$blue12'
  | '$red1'
  | '$red2'
  | '$red3'
  | '$red4'
  | '$red5'
  | '$red6'
  | '$red7'
  | '$red8'
  | '$red9'
  | '$red10'
  | '$red11'
  | '$red12'
  | '$green1'
  | '$green2'
  | '$green3'
  | '$green4'
  | '$green5'
  | '$green6'
  | '$green7'
  | '$green8'
  | '$green9'
  | '$green10'
  | '$green11'
  | '$green12';

export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
export type FontWeight = 'normal' | 'medium' | 'semibold' | 'bold';
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type ButtonVariant = 'solid' | 'outlined' | 'ghost';
export type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type RadiusToken = 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface BoxProps {
  padding?: SpacingToken;
  paddingTop?: SpacingToken;
  paddingBottom?: SpacingToken;
  paddingLeft?: SpacingToken;
  paddingRight?: SpacingToken;
  paddingHorizontal?: SpacingToken;
  paddingVertical?: SpacingToken;
  margin?: SpacingToken;
  marginTop?: SpacingToken;
  marginBottom?: SpacingToken;
  marginLeft?: SpacingToken;
  marginRight?: SpacingToken;
  marginHorizontal?: SpacingToken;
  marginVertical?: SpacingToken;
  backgroundColor?: ColorToken;
  flex?: number;
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  flexWrap?: 'wrap' | 'nowrap' | 'wrap-reverse';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  alignSelf?: 'auto' | 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  gap?: SpacingToken;
  rowGap?: SpacingToken;
  columnGap?: SpacingToken;
  borderRadius?: RadiusToken;
  borderWidth?: number;
  borderColor?: ColorToken;
  width?: number | string;
  height?: number | string;
  minWidth?: number | string;
  minHeight?: number | string;
  maxWidth?: number | string;
  maxHeight?: number | string;
  position?: 'relative' | 'absolute';
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  overflow?: 'visible' | 'hidden' | 'scroll';
  opacity?: number;
  elevation?: number;
  shadowColor?: ColorToken;
  shadowOpacity?: number;
  shadowRadius?: number;
  children?: ReactNode;
  testID?: string;
}

export interface TextProps {
  size?: TextSize;
  weight?: FontWeight;
  color?: ColorToken;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  numberOfLines?: number;
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
  selectable?: boolean;
  textDecorationLine?: 'none' | 'underline' | 'line-through' | 'underline line-through';
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  letterSpacing?: number;
  lineHeight?: number;
  children?: ReactNode;
  testID?: string;
}

export interface HeadingProps {
  level?: HeadingLevel;
  color?: ColorToken;
  textAlign?: 'left' | 'center' | 'right';
  children?: ReactNode;
  testID?: string;
}

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ComponentSize;
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  onPress?: () => void;
  children?: ReactNode;
  testID?: string;
}

export interface InputProps {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChangeText?: (text: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onSubmitEditing?: () => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad' | 'decimal-pad' | 'number-pad' | 'url';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  autoComplete?: 'off' | 'email' | 'name' | 'password' | 'tel' | 'username';
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  editable?: boolean;
  size?: ComponentSize;
  error?: boolean;
  errorMessage?: string;
  label?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  testID?: string;
}

export interface CardProps {
  padding?: SpacingToken;
  margin?: SpacingToken;
  backgroundColor?: ColorToken;
  borderRadius?: RadiusToken;
  bordered?: boolean;
  elevated?: boolean;
  elevationLevel?: 1 | 2 | 3 | 4;
  onPress?: () => void;
  children?: ReactNode;
  testID?: string;
}

export interface IconButtonProps {
  icon: ReactNode;
  variant?: ButtonVariant;
  size?: ComponentSize;
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
  disabled?: boolean;
  onPress?: () => void;
  accessibilityLabel: string;
  testID?: string;
}

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  color?: ColorToken;
  thickness?: number;
  margin?: SpacingToken;
}

export interface BadgeProps {
  variant?: 'solid' | 'outlined' | 'subtle';
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
  size?: 'sm' | 'md' | 'lg';
  children?: ReactNode;
  testID?: string;
}

export interface AvatarProps {
  source?: { uri: string };
  fallback?: string;
  size?: ComponentSize;
  circular?: boolean;
  testID?: string;
}

export interface SwitchProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  testID?: string;
}

export interface ProgressProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning';
  showLabel?: boolean;
  testID?: string;
}

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  borderRadius?: RadiusToken;
  animated?: boolean;
}
