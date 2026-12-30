const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function run(fields) {
    const buttons = { output: { focus() {} }, '[type=submit]': {}, '[type=reset]': {} };
    const listeners = {};
    let result;
    const form = {
        dataset: {right: 'OK', wrong: 'Review'},
        querySelectorAll: key => key === 'fieldset' ? fields : [],
        querySelector: key => key === 'select' ? fields.some(q => q.mark) : buttons[key],
        addEventListener: (name, fn) => { listeners[name] = fn; },
        dispatchEvent: event => { result = event.detail; }
    };
    vm.runInNewContext(fs.readFileSync('assets/exercise.js', 'utf8'), {
        document: { querySelectorAll: () => [form] },
        CustomEvent: class { constructor(name, options) { this.detail = options.detail; } }
    });
    return () => {
        listeners.submit({ preventDefault() {} });
        return result;
    };
}

function question(correct, value, type) {
    const mark = type === 'open' ? { options: Array(4), parentElement: {}, value } : null;
    const details = { querySelector: () => ({}) };
    return {
        mark, dataset: { correct, id: type },
        querySelectorAll: () => [],
        querySelector: key => ({
            select: mark, details, summary: {}, textarea: {}, input: { value },
            'input:checked': type === 'choice' ? {value} : null
        })[key]
    };
}

test('grades choices and decimal commas in a single exercise', () => {
    const result = run([question('0', '0', 'choice'), question('2.5', '2,5', 'decimal'),
                        question('6', '5', 'number')])();
    assert.equal(result.score, 2);
    assert.equal(result.total, 3);
});

test('open answers require a separate marking step and support partial credit', () => {
    const submit = run([question(null, '1', 'open'), question(null, '2', 'open')]);
    assert.equal(submit(), undefined);
    const result = submit();
    assert.equal(result.score, 3);
    assert.equal(result.total, 4);
});
