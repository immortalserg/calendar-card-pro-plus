import { describe, expect, it } from 'vitest';
import { matchEventIconRule, normalizeEventIconRules } from '../src/config/event-icon-rules';
import { normalizeEntities } from '../src/config/config';
import { buildEventPresentation } from '../src/rendering/presentation';
import { buildConfig } from './fixtures';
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

describe('Plus regular expression icon rules', () => {
  const rules = [
    { pattern: 'дантист|стоматолог|dentiste', icon: 'mdi:tooth-outline', color: '#009688' },
    { pattern: 'врач|доктор|médecin', icon: 'mdi:doctor' },
    { pattern: 'гимнастик|gymnastique', icon: 'mdi:gymnastics' },
    { pattern: 'спорт|sport', icon: 'mdi:run' },
  ];

  it('matches case-insensitively and uses the first rule', () => {
    expect(matchEventIconRule(rules, 'ДАНТИСТ 10:30')?.icon).toBe('mdi:tooth-outline');
    expect(matchEventIconRule(rules, 'Спорт: гимнастика')?.icon).toBe('mdi:gymnastics');
    expect(matchEventIconRule(rules, 'Врач')?.icon).toBe('mdi:doctor');
    expect(matchEventIconRule(rules, 'Тренировка — спорт')?.icon).toBe('mdi:run');
    expect(matchEventIconRule(rules, 'Shopping')).toBeUndefined();
  });

  it('normalizes YAML and safely skips invalid patterns, flags and entries', () => {
    const valid = normalizeEventIconRules([
      { pattern: '[', icon: 'mdi:alert' },
      { pattern: 'foo', icon: 'mdi:alert', flags: 'g' },
      { pattern: 'foo', icon: '' },
      null,
      { pattern: '^Sport$', icon: 'mdi:run', flags: 'u' },
      ...rules,
    ]);
    expect(valid).toHaveLength(5);
    expect(matchEventIconRule(valid, 'Sport')?.icon).toBe('mdi:run');
    expect(matchEventIconRule([{ pattern: '[', icon: 'mdi:alert' }], 'x')).toBeUndefined();
    expect(normalizeEntities([{ entity: 'calendar.family', event_icon_rules: rules }])[0].event_icon_rules).toEqual(rules);
  });

  it('chooses a title rule without a preset and preserves private titles', () => {
    const settings = { entity: 'calendar.family', event_icon_rules: rules, preset_icon_size: 27 };
    const config = buildConfig({ entities: [settings] });
    const event = {
      summary: 'Дантист',
      start: { date: '2026-12-21' },
      end: { date: '2026-12-22' },
      _entityId: settings.entity,
      _matchedConfig: settings,
    };
    const parts = buildEventPresentation(event, config, 'ru').contentParts;
    expect(parts.displayIcon).toBe('mdi:tooth-outline');
    expect(parts.displayIconAppearance).toMatchObject({ size: 27, color: '#009688' });
    expect(buildEventPresentation({ ...event, _privateTitle: true }, config, 'ru').contentParts.displayIcon).toBeUndefined();
  });

  it('gives custom rules priority without changing the preset translation', () => {
    const settings = {
      entity: 'calendar.waste',
      event_preset: 'waste_lu',
      event_icon_rules: [{ pattern: 'Papier', icon: 'mdi:book-open', color: '#ff9800' }],
      preset_icons: true,
    };
    const config = buildConfig({ entities: [settings] });
    const event = {
      summary: 'Papier/Carton',
      start: { date: '2026-12-21' },
      end: { date: '2026-12-22' },
      _entityId: settings.entity,
      _matchedConfig: settings,
    };
    const parts = buildEventPresentation(event, config, 'ru').contentParts;
    expect(parts.displayIcon).toBe('mdi:book-open');
    expect(parts.displayTitle).toBe('Бумага и картон');
    expect(parts.displayIconAppearance?.color).toBe('#ff9800');
  });
});
