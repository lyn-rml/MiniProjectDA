import { Category, categoryNames, Preferences } from './preferences';
import { icon, IconName } from './icons';
const descriptions = [
  'Show up. Keep going.',
  'Stay curious. Go deeper.',
  'Build a path of your own.',
  'Back yourself a little more.',
  'Progress, one rep at a time.',
  'Think. Build. Begin again.',
];
const icons: IconName[] = [
  'target',
  'book',
  'briefcase',
  'spark',
  'activity',
  'code',
];
export function categoryContent(name: Category, selected: boolean): string {
  const index = categoryNames.indexOf(name);
  return `<span class="category-top">${icon(icons[index])}${selected ? icon('check') : `<span class="tile-number">0${index + 1}</span>`}</span><span class="category-name">${name}</span><span class="category-description">${descriptions[index]}</span>`;
}
export function home(preferences: Preferences): string {
  return `<header class="page-heading"><h1 tabindex="-1">Home</h1></header>
<section class="intro-card" aria-labelledby="idea-heading"><h2 id="idea-heading">A little momentum.</h2><p><strong>Momentum</strong> means the force or progress that builds when something is already moving.</p><p class="progression">Small actions <span>→</span> consistency <span>→</span> progress <span>→</span> momentum.</p></section>
<section class="collections" aria-labelledby="collections-heading"><div class="section-heading"><div><h2 id="collections-heading">Your quotes</h2><p>Choose one or more categories. Keep at least one selected.</p></div><a href="#/quote" class="quote-link">View quotes ${icon('arrow')}</a></div><ul class="category-grid" aria-label="Quote categories">${categoryNames
    .map((name) => {
      const selected = preferences.categories.includes(name);
      return `<li><button type="button" class="category-tile${selected ? ' selected' : ''}" data-category="${name}" aria-pressed="${selected}">${categoryContent(name, selected)}</button></li>`;
    })
    .join('')}</ul></section>`;
}
export function quoteView(): string {
  return `<h1 class="sr-only" tabindex="-1">Quotes</h1><article class="quote-page" aria-label="Quote"><span class="quotation-mark" aria-hidden="true">“</span><blockquote aria-live="polite" aria-atomic="true"></blockquote><div class="quote-meta"><span></span><time></time></div><div class="quote-actions"><button type="button" class="next-quote" aria-label="Next quote" title="Next quote">${icon('arrow')}</button></div></article>`;
}
export function notFound(): string {
  return `<header class="page-heading"><div><p class="eyebrow">A SMALL DETOUR</p><h1 tabindex="-1">Page not found</h1><p class="page-description">Let’s find your way back.</p></div></header><section class="empty-panel" aria-labelledby="missing-heading"><span class="error-number" aria-hidden="true">404</span><h2 id="missing-heading">A different path awaits.</h2><p>This page doesn’t exist. Your daily pause is still right here.</p><a class="back-home" href="#/home">Back to Home ${icon('arrow')}</a></section>`;
}
export function shell(
  content: string,
  route: string,
  preferences: Preferences,
): string {
  const minimal = route === '/quote';
  return `<a class="skip-link" href="#main-content">Skip to content</a><div class="app-shell"><aside class="sidebar" aria-label="Momentum"><a class="brand" href="#/home" aria-label="Momentum home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span>momentum<span class="brand-period">.</span></span></a><div class="navigation"><nav aria-label="Main navigation">${[
    ['/home', 'Home', 'home'],
    ['/quote', 'Quotes', 'book'],
  ]
    .map(
      ([path, label, name]) =>
        `<a href="#${path}"${route === path ? ' class="active" aria-current="page"' : ''}>${icon(name as IconName)}<span>${label}</span><span class="active-dot" aria-hidden="true"></span></a>`,
    )
    .join(
      '',
    )}</nav></div><div class="sidebar-bottom"><div class="sidebar-rule" aria-hidden="true"></div><p>Small thoughts.<br />Forward motion.</p><span>A moment for yourself.</span></div></aside><div class="workspace${minimal ? ' quote-workspace' : ''}">${minimal ? '' : `<header class="workspace-header"><span class="eyebrow">A DAILY DOSE OF PERSPECTIVE</span><div class="appearance" role="group" aria-label="Color mode"><button type="button" data-theme="light" aria-pressed="${preferences.theme === 'light'}">Light</button><span aria-hidden="true">/</span><button type="button" data-theme="dark" aria-pressed="${preferences.theme === 'dark'}">Dark</button></div></header>`}<main id="main-content" tabindex="-1">${content}</main>${minimal ? '' : '<footer class="workspace-footer"><span>Make room for a good thought.</span><span>Momentum <span aria-hidden="true">↗</span></span></footer>'}</div></div>`;
}
