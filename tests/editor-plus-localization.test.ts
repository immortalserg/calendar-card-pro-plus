import { describe, expect, it } from 'vitest';
import { EDITOR_LANGUAGE_FILES } from '../src/rendering/editor/translations/files';
import { EDITOR_LANGUAGE_STRINGS } from '../src/rendering/editor/translations';
import { EDITOR_STRINGS } from '../src/rendering/editor/strings';

describe('Plus editor translations', () => {
  it.each(['ru', 'fr', 'uk', 'pt', 'lb'])('registers the %s editor dictionary', (language) => {
    expect(EDITOR_LANGUAGE_FILES).toContain(language);
    const strings = EDITOR_LANGUAGE_STRINGS[language];
    for (const key of ['search', 'panel.calendars', 'language_mode', 'show_time', 'show_single_allday_time', 'event_color']) {
      expect(strings[key]).toBeTruthy();
      expect(strings[key]).not.toBe(EDITOR_STRINGS[key]);
    }
    for (const key of Object.keys(strings)) expect(EDITOR_STRINGS[key]).toBeDefined();
  });
});
