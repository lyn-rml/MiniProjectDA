import { Category, categoryNames, Preferences } from './preferences';
import { dailyQuote } from './quotes';
import { categoryContent, home, notFound, quoteView, shell } from './views';

export function mountApp(root: HTMLElement): () => void {
  const preferences = new Preferences();
  let offset = 0;
  let clock: ReturnType<typeof setInterval> | undefined;
  let activated = false;
  function updateQuote(): void {
    const today = new Date();
    const quote = dailyQuote(preferences.categories, today, offset);
    const blockquote = root.querySelector('blockquote')!;
    if (blockquote.textContent !== quote.text)
      blockquote.textContent = quote.text;
    root.querySelector('.quote-meta span')!.textContent = quote.category;
    const time = root.querySelector('time')!;
    time.dateTime = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    time.textContent = new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(today);
  }
  function render(): void {
    clearInterval(clock);
    offset = 0;
    if (!location.hash)
      history.replaceState(
        null,
        '',
        `${location.pathname}${location.search}#/home`,
      );
    const route = location.hash.slice(1);
    const title =
      route === '/home'
        ? 'Home'
        : route === '/quote'
          ? 'Quotes'
          : 'Page not found';
    document.title = `${title} · Momentum`;
    root.innerHTML = shell(
      route === '/home'
        ? home(preferences)
        : route === '/quote'
          ? quoteView()
          : notFound(),
      route,
      preferences,
    );
    if (route === '/quote') {
      updateQuote();
      clock = setInterval(updateQuote, 30_000);
    }
    if (activated)
      root.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
    activated = true;
  }
  function click(event: MouseEvent): void {
    const target = event.target as Element;
    if (target.closest('.skip-link')) {
      event.preventDefault();
      root.querySelector<HTMLElement>('main')?.focus();
      return;
    }
    const button = target.closest<HTMLButtonElement>('button');
    if (!button) return;
    const category = button.dataset.category as Category;
    if (categoryNames.includes(category)) {
      preferences.toggleCategory(category);
      root
        .querySelectorAll<HTMLButtonElement>('[data-category]')
        .forEach((tile) => {
          const name = tile.dataset.category as Category;
          const selected = preferences.categories.includes(name);
          tile.setAttribute('aria-pressed', String(selected));
          tile.classList.toggle('selected', selected);
          tile.innerHTML = categoryContent(name, selected);
        });
    }
    const theme = button.dataset.theme;
    if (theme === 'light' || theme === 'dark') {
      preferences.selectTheme(theme);
      root
        .querySelectorAll<HTMLButtonElement>('[data-theme]')
        .forEach((control) =>
          control.setAttribute(
            'aria-pressed',
            String(control.dataset.theme === theme),
          ),
        );
    }
    if (button.classList.contains('next-quote')) {
      offset++;
      updateQuote();
    }
  }
  window.addEventListener('hashchange', render);
  root.addEventListener('click', click);
  render();
  return () => {
    clearInterval(clock);
    window.removeEventListener('hashchange', render);
    root.removeEventListener('click', click);
  };
}
