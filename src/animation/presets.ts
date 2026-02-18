import {
  FadeIn,
  FadeOut,
  SlideInUp,
  SlideInDown,
  SlideInLeft,
  SlideInRight,
  SlideOutUp,
  SlideOutDown,
  SlideOutLeft,
  SlideOutRight,
  ZoomIn,
  ZoomOut,
  BounceIn,
  BounceOut,
  FadeInDown,
  FadeInUp,
  FadeInLeft,
  FadeInRight,
  FadeOutDown,
  FadeOutUp,
  FadeOutLeft,
  FadeOutRight,
  FlipInXUp,
  FlipInXDown,
  FlipInYLeft,
  FlipInYRight,
  FlipOutXUp,
  FlipOutXDown,
  FlipOutYLeft,
  FlipOutYRight,
  StretchInX,
  StretchInY,
  StretchOutX,
  StretchOutY,
  LightSpeedInLeft,
  LightSpeedInRight,
  LightSpeedOutLeft,
  LightSpeedOutRight,
  PinwheelIn,
  PinwheelOut,
  RotateInDownLeft,
  RotateInDownRight,
  RotateInUpLeft,
  RotateInUpRight,
  RotateOutDownLeft,
  RotateOutDownRight,
  RotateOutUpLeft,
  RotateOutUpRight,
  RollInLeft,
  RollInRight,
  RollOutLeft,
  RollOutRight,
} from 'react-native-reanimated';

const DEFAULT_DURATION = 300;
const SLOW_DURATION = 500;
const FAST_DURATION = 200;

export const FadeInPreset = FadeIn.duration(DEFAULT_DURATION);
export const FadeOutPreset = FadeOut.duration(DEFAULT_DURATION);
export const SlideUpPreset = SlideInUp.duration(DEFAULT_DURATION);
export const SlideDownPreset = SlideInDown.duration(DEFAULT_DURATION);
export const SlideLeftPreset = SlideInLeft.duration(DEFAULT_DURATION);
export const SlideRightPreset = SlideInRight.duration(DEFAULT_DURATION);
export const ScaleInPreset = ZoomIn.duration(DEFAULT_DURATION);
export const ScaleOutPreset = ZoomOut.duration(DEFAULT_DURATION);
export const BounceInPreset = BounceIn.duration(SLOW_DURATION);
export const BounceOutPreset = BounceOut.duration(SLOW_DURATION);
export const FadeInDownPreset = FadeInDown.duration(DEFAULT_DURATION);
export const FadeInUpPreset = FadeInUp.duration(DEFAULT_DURATION);
export const FadeInLeftPreset = FadeInLeft.duration(DEFAULT_DURATION);
export const FadeInRightPreset = FadeInRight.duration(DEFAULT_DURATION);

export const presets = {
  fadeIn: FadeInPreset,
  fadeOut: FadeOutPreset,
  slideUp: SlideUpPreset,
  slideDown: SlideDownPreset,
  slideLeft: SlideLeftPreset,
  slideRight: SlideRightPreset,
  scaleIn: ScaleInPreset,
  scaleOut: ScaleOutPreset,
  bounceIn: BounceInPreset,
  bounceOut: BounceOutPreset,
  fadeInDown: FadeInDownPreset,
  fadeInUp: FadeInUpPreset,
  fadeInLeft: FadeInLeftPreset,
  fadeInRight: FadeInRightPreset,
} as const;

export const enteringPresets = {
  fade: FadeIn,
  slideUp: SlideInUp,
  slideDown: SlideInDown,
  slideLeft: SlideInLeft,
  slideRight: SlideInRight,
  zoom: ZoomIn,
  bounce: BounceIn,
  fadeUp: FadeInUp,
  fadeDown: FadeInDown,
  fadeLeft: FadeInLeft,
  fadeRight: FadeInRight,
  flipX: FlipInXUp,
  flipY: FlipInYLeft,
  stretchX: StretchInX,
  stretchY: StretchInY,
  lightSpeedLeft: LightSpeedInLeft,
  lightSpeedRight: LightSpeedInRight,
  pinwheel: PinwheelIn,
  rotateDownLeft: RotateInDownLeft,
  rotateDownRight: RotateInDownRight,
  rotateUpLeft: RotateInUpLeft,
  rotateUpRight: RotateInUpRight,
  rollLeft: RollInLeft,
  rollRight: RollInRight,
} as const;

export const exitingPresets = {
  fade: FadeOut,
  slideUp: SlideOutUp,
  slideDown: SlideOutDown,
  slideLeft: SlideOutLeft,
  slideRight: SlideOutRight,
  zoom: ZoomOut,
  bounce: BounceOut,
  fadeUp: FadeOutUp,
  fadeDown: FadeOutDown,
  fadeLeft: FadeOutLeft,
  fadeRight: FadeOutRight,
  flipX: FlipOutXUp,
  flipY: FlipOutYLeft,
  stretchX: StretchOutX,
  stretchY: StretchOutY,
  lightSpeedLeft: LightSpeedOutLeft,
  lightSpeedRight: LightSpeedOutRight,
  pinwheel: PinwheelOut,
  rotateDownLeft: RotateOutDownLeft,
  rotateDownRight: RotateOutDownRight,
  rotateUpLeft: RotateOutUpLeft,
  rotateUpRight: RotateOutUpRight,
  rollLeft: RollOutLeft,
  rollRight: RollOutRight,
} as const;

export function createEntering(
  preset: keyof typeof enteringPresets,
  options?: {
    duration?: number;
    delay?: number;
    springify?: boolean;
  }
) {
  let animation = enteringPresets[preset].duration(options?.duration ?? DEFAULT_DURATION);
  
  if (options?.delay) {
    animation = animation.delay(options.delay);
  }
  
  if (options?.springify) {
    animation = animation.springify();
  }
  
  return animation;
}

export function createExiting(
  preset: keyof typeof exitingPresets,
  options?: {
    duration?: number;
    delay?: number;
  }
) {
  let animation = exitingPresets[preset].duration(options?.duration ?? DEFAULT_DURATION);
  
  if (options?.delay) {
    animation = animation.delay(options.delay);
  }
  
  return animation;
}

export const quickPresets = {
  fadeIn: FadeIn.duration(FAST_DURATION),
  fadeOut: FadeOut.duration(FAST_DURATION),
  slideUp: SlideInUp.duration(FAST_DURATION),
  slideDown: SlideInDown.duration(FAST_DURATION),
  scaleIn: ZoomIn.duration(FAST_DURATION),
};

export const slowPresets = {
  fadeIn: FadeIn.duration(SLOW_DURATION),
  fadeOut: FadeOut.duration(SLOW_DURATION),
  slideUp: SlideInUp.duration(SLOW_DURATION),
  slideDown: SlideInDown.duration(SLOW_DURATION),
  scaleIn: ZoomIn.duration(SLOW_DURATION),
};

export const springPresets = {
  fadeIn: FadeIn.springify(),
  slideUp: SlideInUp.springify(),
  slideDown: SlideInDown.springify(),
  slideLeft: SlideInLeft.springify(),
  slideRight: SlideInRight.springify(),
  scaleIn: ZoomIn.springify(),
  bounceIn: BounceIn.springify(),
};

export type EnteringPresetKey = keyof typeof enteringPresets;
export type ExitingPresetKey = keyof typeof exitingPresets;
