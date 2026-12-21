# Calendar Card Pro Plus

An independent MIT-licensed fork of [Calendar Card Pro](https://github.com/alexpfau/calendar-card-pro). Install as a Dashboard repository in Home Assistant Marketplace or HACS.

[![Open in Home Assistant](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=immortalserg&repository=calendar-card-pro-plus&category=plugin)

For the upstream layout and configuration reference, see [Calendar Card Pro documentation](https://calendar-card-pro.alexpfau.com). The original project was created by Alex Pfau; its MIT license is retained.

 Its registered card type is `custom:calendar-card-pro-plus`; the original can remain installed.

## Example

```yaml
type: custom:calendar-card-pro-plus
language: ru
entities:
  - entity: calendar.waste_collection_schedule_luxembourg
    event_preset: waste_lu
    preset_colors: true
    preset_icons: true
    preset_translate: true
  - entity: calendar.holidays_luxembourg
    event_preset: holidays_lu
    preset_icons: true
  - entity: calendar.personal
show_single_allday_time: false
show_multiday_allday_time: false
allday_badge: off
```

Per-calendar presets: `waste_lu`, `holidays_lu`, `holidays_fr`, `holidays_de`, `holidays_ru`, `birthdays`, or no preset (default). The example entity IDs are placeholders. Presets recognize known event names; unmatched events keep the original title and styling. Colors, icons and translation are independently optional and enabled by default when a preset is selected. Event data in Home Assistant is not changed. Preset labels are available in English, French, German, Luxembourgish, Russian, Ukrainian, Portuguese, Italian and Spanish.

The existing single-day and multi-day all-day time switches hide those time rows; disable the all-day badge too if no all-day label is wanted. Timed event times remain visible.

Luxembourgish card and to-do strings are added. The new editor controls are localized in the nine languages. Russian, French, Ukrainian, Portuguese and Luxembourgish editor dictionaries cover common settings and navigation; Russian additionally covers most advanced setting labels. Untranslated keys and extended help use English fallback.

### Preset icon appearance

These optional settings belong to each calendar's entry under `entities`:

```yaml
- entity: calendar.waste_collection_schedule_luxembourg
  event_preset: waste_lu
  preset_icons: true
  preset_icon_size: 24
  preset_icon_gap: 6
  preset_icon_alignment: middle
  preset_icon_color: '#ff9800'
```

Size defaults to 20 px (1–128); gap defaults to 4 px (0–64). Alignment is `top`, `middle` or `bottom`. Omit the color to use the matched event type's color; a CSS color or theme variable overrides it without changing the event accent. All four settings are also available on the calendar's visual editor page. Preset icons remain independently switchable.

### Icons by event title (regular expressions)

Add rules to any calendar, including ones without an event preset. Open that calendar's visual editor under Name & Look → Icon rules (event title), or write the list in YAML:

```yaml
- entity: calendar.semia
  preset_icon_size: 24
  event_icon_rules:
    - pattern: 'дантист|стоматолог|dentiste|zahnarzt'
      icon: mdi:tooth-outline
      color: '#009688'
    - pattern: 'врач|доктор|médecin|arzt'
      icon: mdi:doctor
      color: '#e53935'
    - pattern: 'гимнастик|gymnastique|gymnastik'
      icon: mdi:gymnastics
      color: '#ab47bc'
    - pattern: 'спорт|sport|тренировк'
      icon: mdi:run
      color: '#43a047'
```

The first matching regular expression wins. Matching ignores case by default (flags `iu`); optionally use `flags: 'u'` for case-sensitive Unicode matching. Supported flags: i, m, s, u. Invalid rules are skipped, not fatal. The optional color overrides the calendar's icon color for that rule only. Custom rules override preset icons and work even if preset icons are switched off. Preset colors and translations are otherwise unchanged. The existing icon size, gap and alignment settings also apply to these icons. Private events and empty-day placeholders never receive a matching icon.
