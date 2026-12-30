const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function load(localStorage, gtag, events = {}, levels = []) {
    const items = ['a', 'b', 'c'].map(id => ({
        id, checked: false, classList: { contains: name => name === 'evaluator-item' },
        addEventListener(event, callback) { this.toggle = () => {
            this.checked = !this.checked;
            callback();
        }; }
    }));
    for (const level of levels) level.querySelector = () => items.find(item => !item.checked);
    const document = {
        getElementsByClassName: name => name === 'evaluator-item' ? items : name === 'evaluator-level' ? levels : [],
        getElementById: id => items.find(item => item.id === id)
    };
    vm.runInNewContext(fs.readFileSync('assets/self-evaluation.js', 'utf8'), { document, localStorage, gtag, window: { addEventListener(name, handler) { events[name] = handler; } } });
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

test('changes in another view refresh answers and override stale level completion', () => {
    const data = new Map([['completed-level', '{"level_1":"1"}']]);
    const storage = { getItem: k => data.get(k), setItem: (k,v) => data.set(k,v) };
    const events = {};
    const level = {
        classList: { toggle(name, done) { level.done = done; } }
    };
    const grid = load(storage, undefined, events, [level]);
    assert.equal(level.done, false);
    const tree = load(storage);
    tree.forEach(item => item.toggle());
    events.storage({ key: 'self-evaluator' });
    assert.equal(grid[0].checked, true);
    assert.equal(level.done, true);
    grid[0].toggle();
    assert.equal(level.done, false);
    assert.equal(load(storage)[0].checked, false);
    grid[0].toggle();
    assert.equal(level.done, true);
    data.clear();
    events.pageshow({ persisted: true });
    assert.equal(level.done, false);
});
