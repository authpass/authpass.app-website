export function all<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] {
    return Array.from(root.querySelectorAll<T>(selector));
}

export function first<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T | undefined {
    return all<T>(selector, root)[0];
}

export type System = 'android' | 'iphone' | 'mac' | 'windows' | 'linux';

/** The system this browser runs on. Only used on the page, never stored or sent. */
export function system(): System | undefined {
    const agent = navigator.userAgent || '';
    if (/Android/.test(agent)) return 'android';
    // iPads call themselves Macs, but Macs have no touchscreen.
    if (/iPhone|iPad/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) return 'iphone';
    if (/Macintosh/.test(agent)) return 'mac';
    if (/Windows/.test(agent)) return 'windows';
    if (/Linux|X11/.test(agent) && !/CrOS/.test(agent)) return 'linux';
    return undefined;
}
