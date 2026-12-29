import { all, first, System, system } from './dom';

const downloads: Record<System, { label: string; note: string; href: string }> = {
    android: {
        label: 'Download for Android', note: 'Google Play. Android 7 or later.',
        href: 'https://play.google.com/store/apps/details?id=design.codeux.authpass&referrer=utm_source%3Dwebsite',
    },
    iphone: {
        label: 'Download for iPhone and iPad', note: 'App Store. iOS 15 or later.',
        href: 'https://apps.apple.com/app/authpass-password-manager/id1479297675?ls=1&ct=website&at=11l8ru',
    },
    mac: {
        label: 'Download for Mac', note: 'Mac App Store. macOS 13 or later.',
        href: 'https://apps.apple.com/app/authpass-password-manager/id1478552452?ls=1&mt=12&ct=website&at=11l8ru',
    },
    windows: { label: 'Download for Windows', note: 'Windows 10 or later.', href: '/download/#dl-windows' },
    linux: { label: 'Download for Linux', note: 'Debian, Ubuntu and others.', href: '/download/#dl-linux' },
};

function nameDownload() {
    const on = system();
    if (!on) return;
    const { label, note, href } = downloads[on];
    all<HTMLAnchorElement>('a.get').forEach(link => {
        link.textContent = label;
        link.href = href;
    });
    const text = first('#get-note');
    if (text) {
        const version = text.dataset[on];
        text.textContent = `${version ? 'Version ' + version + '. ' : ''}${note} Free, no ads, no account needed.`;
    }
}

interface Login {
    title: string; user: string; icon: string; url: string; group: string; password: string; code?: boolean;
}

// The made-up vault in the drawing of the app
const logins: Login[] = [
    { title: 'Example Mail', user: 'sam@example.com', icon: 'mail', url: 'https://mail.example.com', group: 'Everyday', password: 'vT8-kelp-orbit-41', code: true },
    { title: 'City Library', user: '20418837', icon: 'book', url: 'https://library.example.org', group: 'Everyday', password: 'quiet.Shelf.77' },
    { title: 'Example Shop', user: 'sam@example.com', icon: 'bag', url: 'https://shop.example.com', group: 'Shopping', password: 'pL4!mango-ridge' },
    { title: 'Home router', user: 'admin', icon: 'router', url: 'http://192.168.1.1', group: 'Home', password: '9-lantern-Fjord' },
    { title: 'Photo Club', user: 'sam.r', icon: 'cam', url: 'https://photos.example.net', group: 'Everyday', password: 'grain&Shutter250', code: true },
    { title: 'Train tickets', user: 'sam@example.com', icon: 'train', url: 'https://rail.example.com', group: 'Travel', password: 'Platform-6-early' },
    { title: 'Web server', user: 'root', icon: 'term', url: 'ssh://server.example.net', group: 'Home', password: 'cedar%Hollow_88', code: true },
];

function drawApp() {
    const app = first('#win');
    const rows = first('#rows');
    const reveal = first<HTMLButtonElement>('#reveal');
    const back = first<HTMLButtonElement>('#back');
    if (!app || !rows || !reveal || !back) return;
    let current = 0;
    let shown = false;

    const set = (id: string, text: string) => {
        const element = first('#' + id);
        if (element) element.textContent = text;
    };
    const icon = (name: string) => `<svg class="h-i" aria-hidden="true"><use href="#${name}"/></svg>`;
    const cell = (login: Login) => icon(login.icon) +
        `<span><b>${login.title}</b><small>${login.user}</small><small class="h-group">${icon('folder')}${login.group}</small></span>` +
        `<span class="h-quick">${login.code ? icon('timer') : ''}${icon('i-copy')}</span>`;
    rows.innerHTML = logins.map(login =>
        `<li><button type="button" class="h-row">${cell(login)}</button></li>`).join('');
    const phone = first('#rows-phone');
    if (phone) phone.innerHTML = logins.slice(0, 6).map(login => `<div class="h-row">${cell(login)}</div>`).join('');
    const buttons = all<HTMLButtonElement>('.h-row', rows);

    const password = () => {
        const field = first('#e-pass');
        if (!field) return;
        field.textContent = shown ? logins[current].password : '••••••••••••';
        field.classList.toggle('h-mono', shown);
        reveal.setAttribute('aria-pressed', String(shown));
        reveal.setAttribute('aria-label', shown ? 'Hide password' : 'Show password');
    };
    // Looks like a one-time code and changes like one. It is not a real code.
    const tick = () => {
        const seconds = Date.now() / 1000;
        const left = 100 - (seconds % 30) / 30 * 100;
        first('.h-ring .h-p')?.setAttribute('stroke-dasharray', `${left.toFixed(1)} 100`);
        set('e-left', `Code, ${Math.ceil(30 - seconds % 30)} s`);
        const seed = Math.sin((Math.floor(seconds / 30) % 9973 + current) * 12.9898) * 43758.5453;
        const digits = ('00000' + Math.floor((seed - Math.floor(seed)) * 1e6)).slice(-6);
        set('e-otp', `${digits.slice(0, 3)} ${digits.slice(3)}`);
    };
    const show = (index: number) => {
        current = index;
        shown = false;
        const login = logins[index];
        set('e-title', login.title);
        set('e-user', login.user);
        set('e-url', login.url);
        set('e-group', login.group);
        first('#e-icon')?.setAttribute('href', '#' + login.icon);
        set('e-site-url', login.url.replace(/^https?:\/\//, ''));
        // Without a code, the website is the lower part of the key.
        const hide = (id: string, hidden: boolean) => {
            const element = first('#' + id);
            if (element) element.hidden = hidden;
        };
        hide('e-code', !login.code);
        hide('e-line', !login.code);
        hide('e-site', !!login.code);
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
        password();
        tick();
    };

    buttons.forEach((button, index) => button.addEventListener('click', () => {
        show(index);
        // Phones show either the list or the login.
        if (app.classList.contains('h-show-list')) {
            app.classList.remove('h-show-list');
            back.focus();
        }
    }));
    back.addEventListener('click', () => {
        app.classList.add('h-show-list');
        buttons[current].focus();
    });
    reveal.addEventListener('click', () => {
        shown = !shown;
        password();
    });
    show(0);
    setInterval(tick, 1000);
}

export function startHome() {
    nameDownload();
    drawApp();
}
