export const categoryNames = [
  'Discipline',
  'Study',
  'Career',
  'Confidence',
  'Fitness',
  'Coding',
] as const;
export type Category = (typeof categoryNames)[number];
export type Theme = 'light' | 'dark';

export class Preferences {
  categories: readonly Category[] = ['Discipline'];
  theme: Theme = 'light';
  constructor(private readonly document: Document = window.document) {
    try {
      const storage = document.defaultView?.localStorage;
      const saved = storage?.getItem('momentum.categories');
      const legacy = storage?.getItem('momentum.category');
      let categories: unknown;
      try {
        categories = saved ? JSON.parse(saved) : [legacy];
      } catch {
        categories = [];
      }
      if (Array.isArray(categories)) {
        const valid = categoryNames.filter((name) => categories.includes(name));
        if (valid.length) this.categories = valid;
      }
      const theme = storage?.getItem('momentum.theme');
      if (theme === 'light' || theme === 'dark') this.theme = theme;
    } catch {
      /* Preferences still work when storage is disabled. */
    }
    this.applyTheme();
  }
  toggleCategory(category: Category): void {
    if (this.categories.length === 1 && this.categories.includes(category))
      return;
    this.categories = this.categories.includes(category)
      ? this.categories.filter((name) => name !== category)
      : categoryNames.filter(
          (name) => this.categories.includes(name) || name === category,
        );
    this.save('momentum.categories', JSON.stringify(this.categories));
  }
  selectTheme(theme: Theme): void {
    this.theme = theme;
    this.applyTheme();
    this.save('momentum.theme', theme);
  }
  private applyTheme(): void {
    this.document.documentElement.dataset.theme = this.theme;
  }
  private save(key: string, value: string): void {
    try {
      this.document.defaultView?.localStorage.setItem(key, value);
    } catch {
      /* Storage is optional. */
    }
  }
}
