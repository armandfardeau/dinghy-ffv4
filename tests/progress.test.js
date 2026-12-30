const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function load(storage) {
    const events = [];
    const listeners = {};
    const form = {
        dataset: { exercise: 'papera' },
        addEventListener: (name, callback) => { listeners[name] = callback; },
        querySelector: () => ({ after() {} })
    };
    const document = {
        documentElement: {lang: 'fr'},
        getElementById: () => null,
        querySelectorAll: () => [form],
        createElement: () => ({})
    };
    vm.runInNewContext(fs.readFileSync('assets/progress.js', 'utf8'), {
        document, localStorage: storage, gtag: (...args) => events.push(args)
    });
    return {listeners, events};
}

const detail = {
    results: [{id: 'a1', points: 1, max: 2, text: 'private'}, {id: 'a2', points: 2, max: 2}],
    score: 3, total: 4
};

test('only the exercise type reaches analytics and only missed IDs are stored for review', () => {
    let raw = '{';
    const {listeners, events} = load({ getItem: () => raw, setItem: (_, value) => { raw = value; } });
    listeners.input();
    listeners.input();
    listeners['exercise-complete']({detail});
    assert.deepEqual(JSON.parse(JSON.stringify(events)), [
        ['event', 'practice_start', {exercise_type: 'papera'}],
        ['event', 'practice_complete', {exercise_type: 'papera'}]
    ]);
    assert.deepEqual(JSON.parse(raw)[0].review, ['a1']);
    assert.ok(!raw.includes('private'));
    for (let i = 0; i < 25; i++) listeners['exercise-complete']({detail});
    assert.equal(JSON.parse(raw).length, 20);
});

test('blocked storage does not prevent completion', () => {
    const {listeners, events} = load({ getItem() { throw Error('blocked'); } });
    listeners['exercise-complete']({detail});
    assert.equal(events[0][1], 'practice_complete');
});
