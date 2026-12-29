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
    // A vault that stays on one device is on neither list.
    const synced = (item: HTMLElement) => item.dataset.place !== 'device';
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
    add('Other places, on both', places[0].filter(item => synced(item) && names[1].indexOf(item.dataset.place) >= 0));
    chosen.forEach((id, index) => add(on(id),
        places[index].filter(item => synced(item) && names[1 - index].indexOf(item.dataset.place) < 0)));
}

export function startFeatures() {
    const page = first('.feat');
    const phone = first<HTMLSelectElement>('#ph', page);
    const computer = first<HTMLSelectElement>('#co', page);
    const hint = first('#ft-guess', page);
    const status = first('#ft-status', page);
    if (!page || !phone || !computer || !hint) return;
    const has = (select: HTMLSelectElement, id: string) => Array.from(select.options).some(option => option.value === id);
    const chosen = () => [phone.value, computer.value].filter(Boolean);

    function draw() {
        page!.dataset.ph = phone!.value;
        page!.dataset.co = computer!.value;
        const download = first<HTMLAnchorElement>('.ft-app', page);
        if (download) {
            const devices = new URLSearchParams({
                phone: phone!.value || 'none',
                computer: computer!.value || 'none',
            });
            download.href = '/download/#' + devices.toString();
        }
        listPlaces(page!, chosen());
    }

    function redraw() {
        draw();
        if (status) status.textContent = `Now showing ${[phone!, computer!].map(part => part.selectedOptions[0].text).join(' and ')}.`;
    }

    // #iphone+mac is somebody's choice, all other targets are places on this page.
    function readAddress(): boolean {
        const ids = location.hash.slice(1).split('+');
        const phones = ids.filter(id => id && has(phone!, id));
        const computers = ids.filter(id => id && has(computer!, id));
        if (phones.length + computers.length !== ids.length || phones.length > 1 || computers.length > 1) return false;
        phone!.value = phones[0] ?? '';
        computer!.value = computers[0] ?? '';
        hint!.textContent = 'From the link you opened.';
        return true;
    }

    const here = system();
    if (!readAddress() && here) {
        const onPhone = has(phone, here);
        (onPhone ? phone : computer).value = here;
        hint.textContent = onPhone ? 'We guessed your phone. Pick your computer too.' : 'We guessed your computer. Pick your phone too.';
    }
    draw();

    [phone, computer].forEach(select => select.addEventListener('change', () => {
        hint.textContent = 'Copy the address of this page to share your choice.';
        history.replaceState(null, '', chosen().length ? `#${chosen().join('+')}` : location.pathname + location.search);
        redraw();
    }));
    addEventListener('hashchange', () => {
        if (readAddress()) redraw();
        else hint.textContent = 'Change it to see other devices.';
    });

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
