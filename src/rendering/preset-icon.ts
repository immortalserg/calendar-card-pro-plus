import type { EntityConfig } from '../config/types';

export interface PresetIconAppearance {
  size: number;
  gap: number;
  alignment: 'text-top' | 'middle' | 'text-bottom';
  color: string;
}

function pixels(value: unknown, fallback: number, min: number, max: number): number {
  const number = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  return typeof number === 'number' && Number.isFinite(number) && number >= min
    ? Math.min(number, max)
    : fallback;
}

/** Preset icon formatting is independent of the title font and background color. */
export function presetIconAppearance(
  config: EntityConfig | undefined,
  eventColor: string,
): PresetIconAppearance {
  return {
    size: pixels(config?.preset_icon_size, 20, 1, 128),
    gap: pixels(config?.preset_icon_gap, 4, 0, 64),
    alignment:
      config?.preset_icon_alignment === 'top'
        ? 'text-top'
        : config?.preset_icon_alignment === 'bottom'
          ? 'text-bottom'
          : 'middle',
    color: config?.preset_icon_color?.trim() || eventColor,
  };
}
