import { describe, expect, it } from 'vitest';
import { matchPreset } from '../src/rendering/event-presets';
import { presetIconAppearance } from '../src/rendering/preset-icon';
import { renderPresetTitle } from '../src/rendering/leaves';
import { render } from 'lit';

describe('Plus event presets', () => {
  it('recognizes Luxembourg collection titles with accents and punctuation', () => {
    expect(matchPreset('waste_lu', 'Papier/Carton', 'ru')).toMatchObject({
      label: 'Бумага и картон', icon: 'mdi:newspaper', color: '#1565C0',
    });
    expect(matchPreset('waste_lu', 'Biodéchets', 'lb')?.label).toBe('Biooffall');
    expect(matchPreset('waste_lu', 'Déchets ménagers en mélange', 'uk')?.key).toBe('waste');
  });
  it('distinguishes countries and preserves unknown events', () => {
    expect(matchPreset('holidays_lu', 'Fête nationale', 'ru')?.key).toBe('luNational');
    expect(matchPreset('holidays_fr', 'Fête nationale', 'ru')?.key).toBe('frNational');
    expect(matchPreset('holidays_de', 'Unknown event', 'ru')).toBeNull();
    expect(matchPreset('none', 'Verre', 'ru')).toBeNull();
    expect(matchPreset('birthdays', 'Birthday Alice', 'ru')?.label).toBe('Birthday Alice');
  });
});

describe('Plus preset icon appearance', () => {
  it('uses independent size, gap, alignment and the matched event color by default', () => {
    expect(presetIconAppearance(undefined, '#1565C0')).toEqual({
      size: 20, gap: 4, alignment: 'middle', color: '#1565C0',
    });
  });
  it('supports independent customization and a zero gap', () => {
    const appearance = presetIconAppearance({
      entity: 'calendar.waste', preset_icon_size: 30, preset_icon_gap: 0,
      preset_icon_alignment: 'top', preset_icon_color: '#abcdef',
    }, '#1565C0');
    expect(appearance).toEqual({ size: 30, gap: 0, alignment: 'text-top', color: '#abcdef' });
    const container = document.createElement('div');
    render(renderPresetTitle('Paper', 'mdi:newspaper', appearance), container);
    const icon = container.querySelector('ha-icon') as HTMLElement;
    expect(icon.getAttribute('icon')).toBe('mdi:newspaper');
    expect(icon.style.getPropertyValue('--mdc-icon-size')).toBe('30px');
    expect(icon.style.width).toBe('30px');
    expect(icon.style.getPropertyValue('margin-inline-end')).toBe('0px');
    expect(icon.style.verticalAlign).toBe('text-top');
    expect(container.textContent).toContain('Paper');
  });
  it('guards invalid dimensions and omits the icon when disabled', () => {
    expect(presetIconAppearance({
      entity: 'calendar.waste', preset_icon_size: -5, preset_icon_gap: 200,
      preset_icon_alignment: 'bottom',
    }, '#1565C0')).toEqual({ size: 20, gap: 64, alignment: 'text-bottom', color: '#1565C0' });
    expect(renderPresetTitle('Paper')).toBe('Paper');
  });
});
