import { startAnalytics } from './analytics';
import { openExtension } from './chrome';
import { startNewsletter } from './newsletter';

function init() {
    document.querySelectorAll<HTMLButtonElement>('button.navbar-burger').forEach(button => {
        const menu = document.getElementById(button.getAttribute('aria-controls') || '');
        if (!menu) return;

        const setExpanded = (expanded: boolean) => {
            button.setAttribute('aria-expanded', String(expanded));
            button.classList.toggle('is-active', expanded);
            menu.classList.toggle('is-active', expanded);
        };

        button.addEventListener('click', () => {
            setExpanded(button.getAttribute('aria-expanded') !== 'true');
        });
        button.closest('nav')?.addEventListener('keydown', event => {
            if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
                setExpanded(false);
                button.focus();
            }
        });
    });
    startNewsletter();
    startAnalytics();
    openExtension();
}

if (document.readyState !== 'loading') {
    init();
} else {
    document.addEventListener('DOMContentLoaded', init);
}

