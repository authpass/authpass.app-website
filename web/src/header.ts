import { all, first } from './dom';

export function startHeader() {
    // Controls that do nothing without JavaScript start hidden.
    all('.js').forEach(element => { element.hidden = false; });

    // The page head reads the same key before it draws anything, see WebsiteTheme.kt.
    first('.theme')?.addEventListener('click', () => {
        const root = document.documentElement;
        const dark = root.dataset.theme
            ? root.dataset.theme === 'dark'
            : matchMedia('(prefers-color-scheme:dark)').matches;
        root.dataset.theme = dark ? 'light' : 'dark';
        try {
            localStorage.setItem('theme', root.dataset.theme);
        } catch {
            // Storage can be blocked. The choice then lasts until the next page.
        }
    });

    const find = first<HTMLAnchorElement>('.find');
    if (!find) return;
    document.addEventListener('keydown', event => {
        const target = event.target instanceof HTMLElement ? event.target : undefined;
        if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey ||
            target?.closest('input, textarea, select, [contenteditable]')) return;
        event.preventDefault();
        find.click();
    });
}
