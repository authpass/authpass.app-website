import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync('src/main/resources/theme/script/main.js', 'utf8');
const action = 'https://example.sibforms.com/serve/test';

async function submit(answer) {
    const calls = [];
    const classes = new Set();
    let handler;
    let resets = 0;
    let prevented = false;
    const status = {
        textContent: '',
        classList: { toggle: (name, on) => { on ? classes.add(name) : classes.delete(name); } },
    };
    const button = { disabled: false };
    const form = {
        action,
        querySelector: selector => selector.includes('status') ? status : button,
        addEventListener: (name, callback) => { if (name === 'submit') handler = callback; },
        reset: () => { resets++; },
    };
    const fetch = async (target, options) => {
        calls.push({ target, ...options });
        return answer();
    };
    runInNewContext(bundle, {
        URL, URLSearchParams, fetch, navigator: {},
        FormData: class { constructor(source) { this.source = source; } },
        window: { self: {}, top: {}, addEventListener() {} },
        document: {
            readyState: 'complete', querySelector: () => null, addEventListener() {},
            querySelectorAll: selector => selector === 'form.newsletter-form' ? [form] : [],
        },
        location: { origin: 'http://localhost', pathname: '/docs/newsletter/', search: '' },
    });
    assert.equal(calls.length, 0, 'no request before submitting');
    await handler({ preventDefault: () => { prevented = true; } });
    return { calls, classes, status, button, form, resets, prevented };
}

test('a signup is sent once and asks for confirmation', async () => {
    const result = await submit(() => ({ ok: true, json: async () => ({ success: true }) }));
    assert.ok(result.prevented);
    assert.equal(result.calls.length, 1);
    assert.equal(result.calls[0].target, action);
    assert.equal(result.calls[0].method, 'POST');
    assert.equal(result.calls[0].credentials, 'omit');
    assert.equal(result.calls[0].body.source, result.form);
    assert.match(result.status.textContent, /check your inbox/);
    assert.deepEqual([...result.classes], ['has-text-success-dark']);
    assert.equal(result.resets, 1);
    assert.equal(result.button.disabled, false);
});

test('a rejected address asks the visitor to check it', async () => {
    const errors = { EMAIL: 'Invalid' };
    const result = await submit(() => ({ ok: false, json: async () => ({ success: false, errors }) }));
    assert.match(result.status.textContent, /check your email address/);
    assert.deepEqual([...result.classes], ['has-text-danger-dark']);
    assert.equal(result.resets, 0);
    assert.equal(result.button.disabled, false);
});

test('a failed signup keeps the address and says so', async () => {
    const answers = [
        () => ({ ok: true, json: async () => ({ success: false }) }),
        () => ({ ok: false, json: async () => ({ success: true }) }),
        () => { throw new TypeError('Failed to fetch'); },
    ];
    for (const answer of answers) {
        const result = await submit(answer);
        assert.match(result.status.textContent, /did not work/);
        assert.deepEqual([...result.classes], ['has-text-danger-dark']);
        assert.equal(result.resets, 0);
        assert.equal(result.button.disabled, false);
    }
});
