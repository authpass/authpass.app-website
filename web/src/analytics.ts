// Only public, editorial pages have this origin and a canonical link.
// Never load a third-party tracker or forward a browser URL to the collector.
const origin = 'https://authpass.app';
const endpoint = 'https://stats.codeux.dev/matomo.php';
const campaigns = new Set(['newsletter', 'github', 'forum', 'release', 'social', 'mastodon', 'reddit']);

function destination(link: URL): [string, string] | undefined {
    if (link.protocol !== 'https:') return;
    const path = link.pathname.toLowerCase();
    switch (link.hostname) {
        case 'authpass.app':
            if (path === '/docs/install/windows-installation/') return ['install', 'windows'];
            if (path === '/docs/install/linux-installation/') return ['install', 'linux'];
            return;
        case 'web.authpass.app': return ['launch', 'web'];
        case 'apps.apple.com':
            if (path.endsWith('/id1478552452')) return ['store', 'macos'];
            if (path.endsWith('/id1479297675')) return ['store', 'ios'];
            return;
        case 'play.google.com': return ['store', path.startsWith('/apps/testing/') ? 'play-beta' : 'play'];
        case 'www.microsoft.com':
        case 'apps.microsoft.com': return ['store', 'microsoft'];
        case 'galaxystore.samsung.com': return ['store', 'samsung'];
        case 'f-droid.org': return ['store', 'fdroid'];
        case 'flathub.org': return ['store', 'flatpak'];
        case 'snapcraft.io': return ['store', 'snap'];
        case 'chromewebstore.google.com': return ['store', 'chrome'];
        case 'community.chocolatey.org': return ['store', 'chocolatey'];
        case 'packagecloud.io': return ['store', 'debian'];
        case 'www.fosshub.com': return ['download', 'fosshub'];
        case 'github.com':
            if (path.startsWith('/authpass/authpass/releases')) return ['download', 'github'];
            if (path.startsWith('/authpass/authpass')) return ['community', 'github'];
            return;
        case 'forum.authpass.app': return ['community', 'forum'];
        case 'data.authpass.app':
            if (path.endsWith('.apk')) return ['download', 'android'];
            if (path.endsWith('.exe') || path.endsWith('.msix')) return ['download', 'windows'];
            if (path.endsWith('.deb')) return ['download', 'debian'];
            if (path.endsWith('.tar.gz')) return ['download', 'linux'];
            if (path.endsWith('.zip') && path.includes('mac')) return ['download', 'macos'];
            if (path.endsWith('.zip') && path.includes('windows')) return ['download', 'portable'];
            return ['download', 'artifacts'];
    }
}

export function startAnalytics() {
    const browser = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (location.origin !== origin || window.top !== window.self ||
        browser.doNotTrack === '1' || browser.globalPrivacyControl || !window.fetch) return;

    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) return;
    const canonical = new URL(link.href);
    if (canonical.origin !== origin || canonical.pathname === '/404.html') return;
    const page = canonical.pathname;
    const section = page === '/' ? 'Home' :
        page === '/download/' ? 'Download' :
        page === '/docs/release-history/' ? 'Release history' :
        page.startsWith('/docs/install/') ? 'Installation' :
        page.startsWith('/docs/') ? 'Documentation' :
        page.startsWith('/articles/') ? 'News' :
        page.startsWith('/legal/') ? 'Legal' : 'Other';
    const url = new URL(page, origin);
    const query = new URLSearchParams(location.search);
    for (const key of ['mtm_campaign', 'utm_campaign', 'utm_source']) {
        const value = query.get(key);
        if (value && campaigns.has(value)) {
            url.searchParams.set('mtm_campaign', value);
            break;
        }
    }

    function send(extra: Record<string, string>) {
        const body = new URLSearchParams({
            idsite: '6', rec: '1', apiv: '1', send_image: '0',
            url: url.href, action_name: section, ...extra
        });
        // A simple cross-origin POST works on navigation. No cookies, referrer,
        // fingerprinting script, custom visitor ID or response access.
        void fetch(endpoint, {
            // Browsers refuse no-cors together with redirect: 'error'.
            method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true,
            referrerPolicy: 'no-referrer', body
        }).catch(() => {});
    }
    send({});
    function follow(event: MouseEvent) {
        if (event.defaultPrevented || event.button > 1 || !(event.target instanceof Element)) return;
        const link = event.target.closest<HTMLAnchorElement>('a[href]');
        if (!link) return;
        let target: URL;
        try {
            target = new URL(link.href);
        } catch {
            return;
        }
        const label = destination(target);
        if (label) send({ e_c: label[0], e_a: label[1], e_n: section });
    }
    document.addEventListener('click', follow);
    document.addEventListener('auxclick', follow);
}
