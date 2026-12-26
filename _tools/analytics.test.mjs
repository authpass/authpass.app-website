import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync('src/main/resources/theme/script/main.js', 'utf8');
const origin = 'https://authpass.app';

function render({ host = origin, path = '/', navigator = {}, search = '', frame = false } = {}) {
    const calls = [];
    const listeners = {};
    class Element {
        constructor(href) { this.href = href; }
        closest() { return this; }
    }
    const document = {
        readyState: 'complete',
        querySelectorAll: () => [],
        querySelector: () => new URL(path, origin),
        addEventListener(name, callback) { listeners[name] = callback; },
    };
    const fetch = async (target, options) => { calls.push({ target, ...options }); };
    const window = { fetch, self: {}, top: {} };
    if (!frame) window.top = window.self;
    runInNewContext(bundle, {
        URL, URLSearchParams, window, document, navigator, fetch, Element,
        location: { origin: host, search, hash: '#private' },
    });
    function click(href, button = 0) {
        listeners[button ? 'auxclick' : 'click']?.({ target: new Element(href), button });
    }
    return { calls, click };
}

test('no tracking on other origins, error pages, embedded pages or privacy signals', () => {
    for (const options of [{ host: 'https://web.authpass.app' }, { host: 'http://localhost' },
        { path: '/404.html' }, { frame: true }, { navigator: { doNotTrack: '1' } },
        { navigator: { globalPrivacyControl: true } }]) {
        const { calls, click } = render(options);
        click('https://web.authpass.app/');
        assert.equal(calls.length, 0);
    }
});

test('browsers accept the request', () => {
    // With no-cors, any other redirect mode makes fetch fail before it sends anything.
    const [call] = render().calls;
    assert.equal(call.mode, 'no-cors');
    assert.ok(call.redirect === undefined || call.redirect === 'follow');
});

test('one clean view and bounded destinations from nested links', () => {
    const { calls, click } = render({
        path: '/docs/release-history/?private#secret', search: '?utm_source=newsletter&code=private',
    });
    click('https://apps.apple.com/app/authpass/id1479297675');
    click('https://apps.apple.com/app/authpass/id1478552452');
    click('https://play.google.com/store/apps/details?id=design.codeux.authpass');
    click('https://data.authpass.app/data/artifact.download/AuthPass-setup-stable.exe?private');
    click('https://web.authpass.app/#private', 1);
    click('https://www.fosshub.com/AuthPass.html');
    click('https://github.com/authpass/authpass/releases');
    click('https://snapcraft.io/authpass');
    click('https://web.authpass.app.fake.invalid/private');
    click('https://web.authpass.app/', 2);
    click('mailto:private@example.invalid');
    assert.deepEqual(calls.map(call => call.body.get('e_a')),
        [null, 'ios', 'macos', 'play', 'windows', 'web', 'fosshub', 'github', 'snap']);
    for (const call of calls) {
        assert.equal(call.target, 'https://stats.codeux.dev/matomo.php');
        assert.equal(call.referrerPolicy, 'no-referrer');
        assert.equal(call.credentials, 'omit');
        assert.equal(call.method, 'POST');
        assert.equal(call.body.get('idsite'), '6');
        assert.equal(call.body.get('url'), origin + '/docs/release-history/?mtm_campaign=newsletter');
        assert.equal(call.body.get('action_name'), 'Release history');
        assert.doesNotMatch(call.body.toString(), /private|secret/);
    }
    const news = render({ path: '/articles/story/', search: '?utm_campaign=private' }).calls[0];
    assert.equal(news.body.get('url'), origin + '/articles/story/');
    assert.equal(news.body.get('action_name'), 'News');
});
