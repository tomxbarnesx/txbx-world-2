import type { ColorName, PoemFeatures } from "./poemFeatures";

export type RGB = [number, number, number];

export type HydraParams = {
  tints: RGB[]; // cycled over time; empty = neutral
};

const TINTS: Record<ColorName, RGB> = {
  red: [1, 0.25, 0.25],
  orange: [1, 0.6, 0.2],
  yellow: [1, 0.95, 0.3],
  green: [0.35, 1, 0.4],
  blue: [0.3, 0.5, 1],
  purple: [0.7, 0.35, 1],
  pink: [1, 0.5, 0.8],
};

export function toHydraParams(features: PoemFeatures): HydraParams {
  return { tints: features.colors.map((c) => TINTS[c]) };
}
