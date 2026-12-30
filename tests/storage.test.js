const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function load(localStorage) {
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
    vm.runInNewContext(fs.readFileSync('assets/self-evaluation.js', 'utf8'), { document, localStorage });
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
