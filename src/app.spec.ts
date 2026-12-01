import { mountApp } from './app';
import { dailyQuote } from './quotes';
let dispose: () => void;
beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '<div id="app"></div>';
  jest.useFakeTimers();
});
afterEach(() => {
  dispose();
  jest.useRealTimers();
});
function start(hash = '#/home') {
  history.replaceState(null, '', hash);
  dispose = mountApp(document.querySelector('#app')!);
}
function click(selector: string) {
  document.querySelector<HTMLElement>(selector)!.click();
}
function navigate(hash: string) {
  history.replaceState(null, '', hash);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
it('selects categories and themes while preserving focus', () => {
  start();
  const button = document.querySelector<HTMLButtonElement>(
    '[data-category="Coding"]',
  )!;
  button.focus();
  button.click();
  expect(button.getAttribute('aria-pressed')).toBe('true');
  expect(document.activeElement).toBe(button);
  click('[data-theme="dark"]');
  expect(document.documentElement.dataset.theme).toBe('dark');
  click('[data-theme="light"]');
  expect(document.documentElement.dataset.theme).toBe('light');
  navigate('#/quote');
  expect(document.activeElement).toBe(document.querySelector('h1'));
  const before = document.querySelector('blockquote')!.textContent;
  click('.next-quote');
  expect(document.querySelector('blockquote')!.textContent).not.toBe(before);
  navigate('#/unknown');
  expect(document.title).toBe('Page not found · Momentum');
  expect(document.querySelector('.back-home')!.getAttribute('href')).toBe(
    '#/home',
  );
});
it('updates the date across midnight and disposes its clock', () => {
  jest.setSystemTime(new Date(2026, 9, 22, 23, 59, 45));
  start('#/quote');
  jest.advanceTimersByTime(30_000);
  expect(document.querySelector('time')!.dateTime).toBe('2026-10-23');
  expect(document.querySelector('blockquote')!.textContent).toBe(
    dailyQuote(['Discipline'], new Date(2026, 9, 23)).text,
  );
  navigate('#/home');
  expect(jest.getTimerCount()).toBe(0);
});
it('starts at Home and skips to content without changing route', () => {
  start('#');
  expect(location.hash).toBe('#/home');
  click('.skip-link');
  expect(document.activeElement).toBe(document.querySelector('main'));
  expect(location.hash).toBe('#/home');
  click('.brand');
});
