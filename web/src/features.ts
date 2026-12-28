import { all, first, system } from './dom';

/** Lists the places both devices can use, then those only one of them can. */
function listPlaces(page: HTMLElement, chosen: string[]) {
    const box = first('#ft-both', page);
    if (!box) return;
    box.hidden = chosen.length < 2;
    all('.ft-own', page).forEach(part => { part.hidden = chosen.length > 1; });
    box.replaceChildren();
    if (box.hidden) return;

    const places = chosen.map(id => all(`[data-on="${id}"] > li`, page));
    const names = places.map(items => items.map(item => item.dataset.place));
    const add = (title: string, items: HTMLElement[]) => {
        if (!items.length) return;
        const heading = document.createElement('h3');
        heading.textContent = title;
        const list = document.createElement('ul');
        list.append(...items.map(item => item.cloneNode(true)));
        box.append(heading, list);
    };
    const on = (id: string) => {
        const title = first(`.ft-own.d-${id} h3`, page)?.textContent ?? '';
        return `Only ${title.charAt(0).toLowerCase()}${title.slice(1)}`;
    };
    add('Other places, on both', places[0].filter(item => names[1].indexOf(item.dataset.place) >= 0));
    chosen.forEach((id, index) => add(on(id),
        places[index].filter(item => names[1 - index].indexOf(item.dataset.place) < 0)));
}

export function startFeatures() {
    const page = first('.feat');
    const phone = first<HTMLSelectElement>('#ph', page);
    const computer = first<HTMLSelectElement>('#co', page);
    const hint = first('#ft-guess', page);
    if (!page || !phone || !computer || !hint) return;
    const has = (select: HTMLSelectElement, id: string) => Array.from(select.options).some(option => option.value === id);
    const chosen = () => [phone.value, computer.value].filter(Boolean);

    function draw() {
        page!.dataset.ph = phone!.value;
        page!.dataset.co = computer!.value;
        listPlaces(page!, chosen());
    }

    // #iphone+mac is somebody's choice, all other targets are places on this page.
    function readAddress(): boolean {
        const ids = location.hash.slice(1).split('+');
        if (!ids.every(id => id && (has(phone!, id) || has(computer!, id)))) return false;
        phone!.value = ids.find(id => has(phone!, id)) ?? '';
        computer!.value = ids.find(id => has(computer!, id)) ?? '';
        hint!.textContent = 'From the link you opened.';
        return true;
    }

    const here = system();
    if (!readAddress() && here) {
        (has(phone, here) ? phone : computer).value = here;
        hint.textContent = 'We guessed this. Change it if it’s wrong.';
    }
    draw();

    [phone, computer].forEach(select => select.addEventListener('change', () => {
        hint.textContent = 'Your choice is in the address of this page, so you can share it.';
        history.replaceState(null, '', chosen().length ? `#${chosen().join('+')}` : location.pathname + location.search);
        draw();
    }));
    addEventListener('hashchange', () => { if (readAddress()) draw(); });

    page.addEventListener('click', event => {
        const button = event.target instanceof Element ? event.target.closest('.ft-tog') ??
            first('.ft-open', event.target.closest('.ft-row') ?? document.createElement('i')) : null;
        const part = button && document.getElementById(button.getAttribute('aria-controls') ?? '');
        if (!part) return;
        const open = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(open));
        if (button.matches('.ft-open')) part.hidden = !open;
    });
}
