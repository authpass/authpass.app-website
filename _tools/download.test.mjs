import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync('src/main/resources/theme/script/main.js', 'utf8');

function open(hash) {
    const options = ['ph-iphone', 'ph-android', 'ph-none', 'co-windows', 'co-linux', 'co-none', 'co-web']
        .map(id => ({ id, name: id.split('-')[0] }));
    const button = { addEventListener() {} };
    const document = {
        readyState: 'complete',
        querySelector: () => null,
        querySelectorAll(selector) {
            if (selector === '#copyplan' || selector === '#copied') return [button];
            if (selector === '.ask input[type=radio]') return options;
            return [];
        },
    };
    runInNewContext(bundle, {
        document, window: { self: {}, top: {} }, navigator: {}, URL, URLSearchParams,
        location: { pathname: '/download/', hash }, addEventListener() {},
    });
    return options.filter(option => option.checked).map(option => option.id);
}

test('download plan accepts device pairs, web and explicit omissions', () => {
    assert.deepEqual(open('#phone=iphone&computer=linux'), ['ph-iphone', 'co-linux']);
    assert.deepEqual(open('#phone=android&computer=web'), ['ph-android', 'co-web']);
    assert.deepEqual(open('#phone=none&computer=windows'), ['ph-none', 'co-windows']);
    assert.deepEqual(open('#phone=iphone&computer=none'), ['ph-iphone', 'co-none']);
});

test('ignore unrelated anchors, unknown devices and values in the wrong group', () => {
    assert.deepEqual(open('#dl-linux'), []);
    assert.deepEqual(open('#phone=windows&computer=android'), []);
    assert.deepEqual(open('#phone=iphone&computer=unknown'), ['ph-iphone']);
});
