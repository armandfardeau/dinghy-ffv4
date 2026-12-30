const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function load(localStorage, gtag) {
    const items = ['a', 'b', 'c'].map(id => ({
        id, checked: false, classList: { contains: name => name === 'evaluator-item' },
        addEventListener(event, callback) { this.toggle = () => {
            this.checked = !this.checked;
            callback();
        }; }
    }));
    const document = {
        getElementsByClassName: name => name === 'evaluator-item' ? items : [],
        getElementById: id => items.find(item => item.id === id)
    };
    vm.runInNewContext(fs.readFileSync('assets/self-evaluation.js', 'utf8'), { document, localStorage, gtag });
    return items;
}

for (const initial of [null, '{', '[]', 'true']) {
    test('restore multiple changes with initial storage ' + initial, () => {
        const data = new Map([['self-evaluator', initial]]);
        const storage = { getItem: key => data.get(key) ?? null, setItem: (k,v) => data.set(k,v) };
        const [a,b,c] = load(storage);
        a.toggle();
        b.toggle();
        c.toggle();
        b.toggle();
        assert.deepEqual(load(storage).map(item => item.checked), [true, false, true]);
    });
}

test('blocked storage does not interrupt interaction', () => {
    const blocked = () => { throw Error('blocked'); };
    const [a] = load({ getItem: blocked, setItem: blocked });
    a.toggle();
    assert.equal(a.checked, true);
});

test('only the first interaction reports a start without answers, never restored answers', () => {
    const events = [];
    const storage = { getItem: key => key === 'self-evaluator' ? '{"a":"1"}' : null, setItem() {} };
    const [a,b] = load(storage, (...args) => events.push(args));
    assert.equal(a.checked, true);
    assert.deepEqual(events, []);
    a.toggle();
    b.toggle();
    assert.deepEqual(events, [['event', 'self_evaluation_start']]);
});
