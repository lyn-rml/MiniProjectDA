import { dailyQuote, quoteForDate } from './quotes';
import { categoryNames } from './preferences';
it('is stable during a local day and changes the next day', () => {
  for (const category of categoryNames) {
    expect(quoteForDate(category, new Date(2026, 9, 22, 0, 1))).toBe(
      quoteForDate(category, new Date(2026, 9, 22, 23, 59)),
    );
    expect(quoteForDate(category, new Date(2026, 9, 22))).not.toBe(
      quoteForDate(category, new Date(2026, 9, 23)),
    );
  }
});
it('rotates all quotes within selected categories regardless of selection order', () => {
  const date = new Date(2026, 9, 22);
  expect(dailyQuote(['Coding', 'Study'], date)).toEqual(
    dailyQuote(['Study', 'Coding'], date),
  );
  const results = Array.from({ length: 6 }, (_, offset) =>
    dailyQuote(['Study', 'Coding'], date, offset),
  );
  expect(new Set(results.map((q) => q.text)).size).toBe(6);
  expect(results.every((q) => ['Study', 'Coding'].includes(q.category))).toBe(
    true,
  );
  expect(dailyQuote(['Study', 'Coding'], date, 6)).toEqual(results[0]);
});
it('falls back to Discipline and supports dates before the epoch', () => {
  expect(dailyQuote([], new Date(1960, 0, 1)).category).toBe('Discipline');
  expect(quoteForDate('Study', new Date(1960, 0, 1))).toBeTruthy();
});
