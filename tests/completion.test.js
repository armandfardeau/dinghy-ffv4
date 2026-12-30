const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('completion follows answers, ignoring stale level flags', () => {
    const items = ['a', 'b'].map(id => ({
        id, checked: false, classList: { contains: name => name === 'evaluator-item' },
        addEventListener() {}
    }));
    const levels = [items, []].map(inputs => ({
        getElementsByClassName: () => inputs,
        classList: { toggle(name, value) { this[name] = value; } },
        addEventListener(event, callback) { this[event] = callback; }
    }));
    const document = {
        getElementsByClassName: name => name === 'evaluator-item' ? items : levels,
        getElementById: id => items.find(item => item.id === id)
    };
    const localStorage = {
        getItem: key => key === 'self-evaluator' ? '{"a":"1"}' : '{"level_1":"1"}'
    };
    vm.runInNewContext(fs.readFileSync('assets/self-evaluation.js','utf8'), { document, localStorage });
    const completed = () => levels.map(level => level.classList.completed);
    assert.deepEqual(completed(), [false, false]);
    items[1].checked = true;
    levels[0].change();
    assert.deepEqual(completed(), [true, false]);
    items[0].checked = false;
    levels[0].change();
    assert.deepEqual(completed(), [false, false]);
});
