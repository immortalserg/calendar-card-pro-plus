import type { EventIconRule } from './types';

/** Only deterministic, non-stateful regex flags; default is case-insensitive Unicode. */
function expression(pattern: string, flags = 'iu'): RegExp | undefined {
  if (!pattern || !/^[imsu]*$/.test(flags)) return undefined;
  try {
    return new RegExp(pattern, flags);
  } catch {
    return undefined;
  }
}

/** Ignore malformed entries without stopping the calendar card from rendering. */
export function normalizeEventIconRules(value: unknown): EventIconRule[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const rules: EventIconRule[] = [];
  for (const raw of value) {
    if (!raw || typeof raw !== 'object') continue;
    const { pattern, icon, color, flags } = raw;
    if (typeof pattern !== 'string' || typeof icon !== 'string' || !icon.trim()) continue;
    if (flags !== undefined && typeof flags !== 'string') continue;
    if (!expression(pattern, flags)) continue;
    rules.push({
      pattern,
      icon: icon.trim(),
      ...(typeof color === 'string' && color.trim() ? { color: color.trim() } : {}),
      ...(typeof flags === 'string' ? { flags } : {}),
    });
  }
  return rules.length ? rules : undefined;
}

/** Title before preset translation; the first valid match wins. */
export function matchEventIconRule(
  rules: readonly EventIconRule[] | undefined,
  title: string,
): EventIconRule | undefined {
  if (!Array.isArray(rules)) return undefined;
  for (const rule of rules) {
    if (!rule || typeof rule.pattern !== 'string' || typeof rule.icon !== 'string' || !rule.icon.trim()) continue;
    if (expression(rule.pattern, rule.flags)?.test(title)) return rule;
  }
  return undefined;
}
