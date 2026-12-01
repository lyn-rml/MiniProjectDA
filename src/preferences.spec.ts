import { Preferences } from './preferences';
beforeEach(() => localStorage.clear());
afterEach(() => {
  jest.restoreAllMocks();
  delete document.documentElement.dataset.theme;
});
it('defaults to light and Discipline and prevents an empty selection', () => {
  const p = new Preferences();
  p.toggleCategory('Discipline');
  expect(p.categories).toEqual(['Discipline']);
  expect(p.theme).toBe('light');
});
it('restores legacy and multiple categories in canonical order', () => {
  localStorage.setItem('momentum.category', 'Coding');
  expect(new Preferences().categories).toEqual(['Coding']);
  localStorage.setItem(
    'momentum.categories',
    '["Coding","Study","Study","invalid"]',
  );
  localStorage.setItem('momentum.theme', 'dark');
  const p = new Preferences();
  expect(p.categories).toEqual(['Study', 'Coding']);
  expect(p.theme).toBe('dark');
  expect(document.documentElement.dataset.theme).toBe('dark');
});
it.each(['bad json', '{}', '[]', '["invalid"]'])(
  'ignores invalid saved categories %s',
  (value) => {
    localStorage.setItem('momentum.categories', value);
    localStorage.setItem('momentum.theme', 'invalid');
    const p = new Preferences();
    expect(p.categories).toEqual(['Discipline']);
    expect(p.theme).toBe('light');
  },
);
it('persists category and theme changes', () => {
  const p = new Preferences();
  p.toggleCategory('Study');
  p.toggleCategory('Discipline');
  p.selectTheme('dark');
  expect(JSON.parse(localStorage.getItem('momentum.categories')!)).toEqual([
    'Study',
  ]);
  expect(new Preferences().theme).toBe('dark');
});
it('keeps working if storage reads and writes throw', () => {
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('disabled');
  });
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('full');
  });
  const p = new Preferences();
  p.toggleCategory('Coding');
  p.selectTheme('dark');
  expect(p.categories).toEqual(['Discipline', 'Coding']);
  expect(p.theme).toBe('dark');
});
