import { all, first } from './dom';

export function startHelp() {
    const box = first<HTMLInputElement>('#q');
    const count = first('#count');
    const nothing = first('#nothing');
    const everything = first<HTMLInputElement>('#on-all');
    if (!box || !count || !nothing || !everything) return;
    const topics = all('#topics .topic');
    const guides = all('#topics .topic li[data-k]');
    const people = first('#t-ask');

    const filter = () => {
        const words = box.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        let found = 0;
        guides.forEach(guide => {
            // Whom to ask stays visible for every search.
            if (people?.contains(guide)) return;
            const text = `${guide.textContent} ${guide.dataset.k}`.toLowerCase();
            guide.hidden = !words.every(word => text.includes(word));
            // The device filter hides guides with CSS.
            if (!guide.hidden && getComputedStyle(guide).display !== 'none') found++;
        });
        topics.forEach(topic => {
            topic.hidden = topic !== people && !guides.some(guide => topic.contains(guide) &&
                !guide.hidden && getComputedStyle(guide).display !== 'none');
        });
        nothing.hidden = found > 0;
        count.textContent = words.length ? (found === 1 ? '1 answer' : `${found} answers`) : '';
    };
    // A hidden topic would hide its guides from the check above.
    const update = () => {
        topics.forEach(topic => { topic.hidden = false; });
        filter();
    };
    box.addEventListener('input', update);
    all('.chips input').forEach(option => option.addEventListener('change', update));

    // Open the answer that a link points to, whatever is filtered right now.
    const open = () => {
        if (location.hash === '#q') {
            // Browsers move the focus themselves when they follow the link, but not all of them to the box.
            const focus = () => setTimeout(() => box.focus());
            if (document.readyState === 'complete') focus();
            else window.addEventListener('load', focus);
            return;
        }
        const target = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
        if (!target || !target.closest('#topics')) return;
        if (box.value || !everything.checked) {
            box.value = '';
            everything.checked = true;
            update();
        }
        const answer = first<HTMLDetailsElement>(':scope > details', target);
        if (answer) {
            answer.open = true;
            target.scrollIntoView({ block: 'center', behavior: 'auto' });
        }
    };
    window.addEventListener('hashchange', open);
    document.addEventListener('click', event => {
        const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href*="#"]') : null;
        // Clicking the same link twice doesn't change the address.
        if (link && link.hash === location.hash && link.pathname === location.pathname) setTimeout(open);
    });
    open();
}
