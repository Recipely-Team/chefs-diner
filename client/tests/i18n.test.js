import { describe, expect, it } from 'vitest';
import { LANGS, STRINGS, setLocale, t, tl } from '../src/i18n';

const holes = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe('i18n', () => {
  it('every row has the app’s 14 languages, non-empty, with the English placeholders', () => {
    expect(LANGS).toHaveLength(14);
    for (const [key, row] of Object.entries(STRINGS)) {
      expect(row, key).toHaveLength(14);
      for (const cell of row) {
        expect(cell.trim(), key).not.toBe('');
        expect(holes(cell), key).toEqual(holes(row[0]));
      }
    }
  });

  it('picks the language from a locale tag, translates design labels, falls back to English', () => {
    setLocale('ja-JP');
    expect(t('levelUp', { n: 4 })).toBe('レベル4！');
    expect(tl('Lemon tree')).toBe('レモンの木');
    setLocale('xx');
    expect(t('levelUp', { n: 4 })).toBe('Level 4!');
    expect(tl('Unknown')).toBe('Unknown');
  });
});
