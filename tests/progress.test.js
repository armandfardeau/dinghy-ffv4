const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function load(storage, skill) {
    const events = [];
    const listeners = {};
    const form = {
        dataset: { exercise: skill ? 'quiz' : 'papera', skill },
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

function dashboard(storage, lang) {
    const cells = {};
    const branches = ['crew', 'helm', 'nature'].map(branch => ({
        dataset: {branch, items: branch + '1 ' + branch + '2'},
        querySelector(selector) { return cells[branch + selector] ||= {}; }
    }));
    const links = [
        {dataset: {set: 'papera'}, cloneNode: () => ({})},
        {dataset: {question: 'papera/a1', branches: 'crew helm'}, cloneNode: () => ({})},
        {dataset: {question: 'papera/a2', branches: 'helm'}, cloneNode: () => ({})}
    ];
    const status = {};
    const list = {children: [], replaceChildren() { this.children = []; }, append(item) { this.children.push(item); }};
    let clear;
    const controls = {querySelector: () => ({addEventListener: (_, fn) => { clear = fn; }})};
    const panel = {
        dataset: {unassessed: 'N/A', unavailable: 'blocked'},
        querySelector: selector => ({
            '[role=status]': status, ol: list, details: controls,
            '#question-catalog': {content: {querySelectorAll: () => links}}
        })[selector],
        querySelectorAll: selector => selector === 'td' ? Object.values(cells) : branches
    };
    const document = {
        documentElement: {lang}, getElementById: () => panel,
        querySelectorAll: () => [], createElement: () => ({append() {}})
    };
    vm.runInNewContext(fs.readFileSync('assets/progress.js', 'utf8'), {
        document, localStorage: storage, window: {addEventListener() {}}
    });
    return {cells, status, list, clear};
}

test('latest detailed score per question across languages, independent of checklist and legacy history', () => {
    const legacy = {date: 1, set: 'papera', score: 4, total: 4, review: []};
    const data = new Map([
        ['self-evaluator', '{"crew1":"1","crew2":"0"}'],
        ['dinghy.practice.v1.fr', JSON.stringify([legacy])]
    ]);
    const storage = {
        getItem: key => data.get(key) ?? null,
        setItem: (key, value) => data.set(key, value),
        removeItem: key => data.delete(key)
    };
    const initial = dashboard(storage, 'fr');
    assert.equal(initial.list.children.length, 1);
    assert.equal(initial.cells['crew[data-theory]'].textContent, 'N/A');
    load(storage).listeners['exercise-complete']({detail});
    const english = dashboard(storage, 'en');
    assert.equal(english.cells['crew[data-theory]'].textContent, '1 / 2');
    assert.equal(english.cells['helm[data-theory]'].textContent, '3 / 4');
    assert.equal(english.cells['crew[data-practice]'].textContent, '1 / 2');
    data.set('dinghy.practice.v1.en', JSON.stringify([{...legacy, date: Date.now() + 100,
        score: 0, total: 2, results: [{id: 'a1', points: 0, max: 2}]}]));
    const french = dashboard(storage, 'fr');
    assert.equal(french.cells['crew[data-theory]'].textContent, '0 / 2');
    assert.equal(french.cells['helm[data-theory]'].textContent, '2 / 4');
    assert.equal(french.cells['nature[data-theory]'].textContent, 'N/A');
    french.clear();
    assert.deepEqual([...data.keys()], ['self-evaluator']);
    assert.equal(french.cells['crew[data-practice]'].textContent, '1 / 2');
    assert.equal(french.cells['crew[data-theory]'].textContent, 'N/A');
});

test('blocked dashboard storage reports unavailable instead of zero', () => {
    const view = dashboard({getItem() { throw Error('blocked'); }}, 'en');
    assert.equal(view.status.textContent, 'blocked');
    assert.equal(view.list.children.length, 0);
});

test('skill quiz start fires only once per attempt without results', () => {
    const {listeners, events} = load({}, 'trim');
    listeners.input();
    listeners.input();
    assert.deepEqual(JSON.parse(JSON.stringify(events[1])),
        ['event', 'skill_quiz_start', {branch: 'trim', language: 'fr'}]);
    assert.equal(events.length, 2);
});

test('tree analytics only report navigation with fixed metadata', () => {
    const events = [];
    const handlers = {};
    const branch = {id: 'trim'};
    const target = {closest: () => branch};
    const tree = {addEventListener: (_, fn) => { handlers.lesson = fn; }};
    const tabs = {addEventListener: (_, fn) => { handlers.switch = fn; }};
    const context = {
        location: {hash: '#trim'},
        document: {
            documentElement: {lang: 'fr'},
            querySelector: key => key === '.skill-tree' ? tree : tabs,
            getElementById: () => target
        },
        window: {addEventListener: (key, fn) => { handlers[key] = fn; }},
        gtag: (_, name, params) => events.push([name, params])
    };
    const script = fs.readFileSync('assets/skill-events.js', 'utf8');
    vm.runInNewContext(script, context);
    handlers.lesson({target: {closest: () => target}});
    handlers.switch({target});
    assert.deepEqual(JSON.parse(JSON.stringify(events)), [
        ['skill_tree_view', {view: 'tree', language: 'fr'}],
        ['skill_branch_open', {view: 'tree', language: 'fr', branch: 'trim'}],
        ['skill_lesson_open', {view: 'tree', language: 'fr', branch: 'trim'}],
        ['evaluation_view_switch', {view: 'tree', language: 'fr'}]
    ]);
    delete context.gtag;
    vm.runInNewContext(script, context);
    handlers.hashchange();
    assert.equal(events.length, 4);
});
