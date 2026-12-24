import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync('src/main/resources/theme/script/main.js', 'utf8');
const extension = 'chrome-extension://ihihmaghjcnhlgihikkiopeikigoicli/';

async function open(pathname, installed, hash = '') {
    const visits = [];
    const probes = [];
    const listeners = {};
    const window = { self: {}, top: {}, addEventListener: (name, callback) => { listeners[name] = callback; } };
    runInNewContext(bundle, {
        URL, URLSearchParams, window, navigator: {},
        document: { readyState: 'complete', querySelectorAll: () => [], querySelector: () => null },
        fetch: async target => {
            probes.push(target);
            if (!installed) throw new TypeError('Failed to fetch');
        },
        location: { origin: 'https://authpass.app', pathname, search: '', hash, replace: target => visits.push(target) },
    });
    await new Promise(resolve => setImmediate(resolve));
    return { visits, probes, listeners };
}

test('the Chrome help page opens an installed extension', async () => {
    const { visits, probes } = await open('/docs/chrome-autofill/', true);
    assert.deepEqual(probes, [extension + 'icon16.png']);
    assert.deepEqual(visits, [extension + 'pair.html']);
});

test('it stays open without the extension and looks again on return', async () => {
    const { visits, probes, listeners } = await open('/docs/chrome-autofill/', false);
    listeners.focus();
    assert.equal(probes.length, 2);
    assert.deepEqual(visits, []);
});

test('the download section stays open with the extension', async () => {
    const { visits, probes, listeners } = await open('/docs/chrome-autofill/', true, '#download');
    listeners.focus();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual([visits, probes], [[], []]);
});

test('no other page looks for the extension', async () => {
    const { visits, probes, listeners } = await open('/docs/', true);
    assert.deepEqual([visits, probes, listeners], [[], [], {}]);
});
