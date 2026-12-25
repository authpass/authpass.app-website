import { all, first, system } from './dom';

const devices: Record<string, string> = {
    'c-a': 'Android', 'c-i': 'iPhone, iPad', 'c-m': 'Mac', 'c-w': 'Windows', 'c-l': 'Linux', 'c-b': 'Web app',
};

function chooseDevice() {
    const on = system();
    if (!on) return;
    const option = first<HTMLInputElement>(`#${on === 'android' || on === 'iphone' ? 'ph' : 'co'}-${on}`);
    if (option) option.checked = true;
}

// Phones stack the table with CSS. That removes its table roles, and every cell
// then needs the name of its device.
function labelTable() {
    const table = first('.mx');
    if (!table) return;
    const roles: [string, string][] = [
        ['tr', 'row'], ['tbody, thead', 'rowgroup'], ['tbody th', 'rowheader'], ['thead th', 'columnheader'], ['td', 'cell'],
    ];
    table.setAttribute('role', 'table');
    roles.forEach(([selector, role]) => all(selector, table).forEach(e => e.setAttribute('role', role)));
    all('td', table).forEach(cell => {
        const device = cell.classList[0];
        const name = document.createElement('span');
        name.className = 'dn';
        name.textContent = devices[device] ?? '';
        cell.dataset.d = device;
        cell.prepend(name);
    });
}

function steps(): string {
    const lines: string[] = [];
    all('.steps > li').forEach((step, index) => {
        lines.push(`${index + 1}. ${first('h3', step)?.innerText.trim() ?? ''}`);
        all('.dev, :scope > p', step).filter(part => part.offsetParent).forEach(part => {
            const device = first('h4', part)?.innerText;
            const text = (part.tagName === 'P' ? [part] : all('p', part))
                .map(paragraph => paragraph.innerText.replace(/\s+/g, ' ')).join(' ');
            lines.push(`   ${device ? device + ': ' : ''}${text}`);
            const link = first<HTMLAnchorElement>('a.btn', part);
            if (link) lines.push(`   ${link.href}`);
        });
    });
    return lines.join('\n');
}

export function startDownload() {
    const button = first('#copyplan');
    const status = first('#copied');
    if (!button || !status) return;
    chooseDevice();
    labelTable();
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(steps());
            status.textContent = 'Copied';
        } catch {
            status.textContent = 'Copying isn’t allowed here';
        }
        setTimeout(() => { status.textContent = ''; }, 4000);
    });
}
