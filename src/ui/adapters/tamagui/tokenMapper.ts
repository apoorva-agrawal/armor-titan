import type { SpacingToken, ColorToken, RadiusToken } from '../../primitives/types';

const radiusMap: Record<RadiusToken, number> = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const mapTokens = {
  spacing: (token?: SpacingToken): string | undefined => {
    return token;
  },

  color: (token?: ColorToken): string | undefined => {
    return token;
  },

  radius: (token?: RadiusToken): number | undefined => {
    return token ? radiusMap[token] : undefined;
  },
};

export { radiusMap };
