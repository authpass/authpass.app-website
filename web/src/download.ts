import { all, first, system } from './dom';

function chooseDevice() {
    const on = system();
    if (!on) return;
    const option = first<HTMLInputElement>(`#${on === 'android' || on === 'iphone' ? 'ph' : 'co'}-${on}`);
    if (option) option.checked = true;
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
