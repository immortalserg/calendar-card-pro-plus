import { describe, expect, it } from 'vitest';
import { matchPreset } from '../src/rendering/event-presets';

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
