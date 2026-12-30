const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function setup(blocked = false) {
    const cards = ['helm', 'trim', 'crew', 'nature'].map(skill => {
        const fields = {};
        const item = {dataset: {item: skill, lesson: "/lesson"}, textContent: skill};
        return {
            dataset: {skill},
            querySelectorAll: () => [item],
            querySelector: key => fields[key] ||= {}
        };
    });
    let visible, change, saved;
    const status = {};
    const plan = {
        querySelector: key => ({
            template: {content: {querySelectorAll: () => cards}},
            '.plan-status': status,
            '#suggestions': {replaceChildren(...list) { visible = list; }},
            button: {addEventListener() {}}
        })[key],
        addEventListener(name, fn) { change = fn; }
    };
    const window = {addEventListener() {}};
    vm.runInNewContext(fs.readFileSync('assets/session-plan.js', 'utf8'), {
        document: {
            documentElement: {lang: 'en'}, getElementById: () => plan,
            createElement: () => ({}), body: {append() {}}
        },
        window, localStorage: {
            getItem: () => saved,
            setItem(_, value) { if (blocked) throw Error(); saved = value; }
        }
    });
    const links = cards.map(({dataset: {skill}}) => ({
        dataset: {question: skill, criteria: skill, branches: skill}, href: '/' + skill
    }));
    return {
        render(results, questions = links) {
            window.sessionPlan(results, {}, questions, !blocked);
            return visible;
        },
        select: value => change({target: {value, checked: true}}),
        status
    };
}

test('recent errors first, then unseen questions, then oldest success, retaining choices', () => {
    const plan = setup();
    const results = new Map();
    assert.equal(plan.render(results).length, 3);
    plan.select('helm');
    results.set('nature', {points: 0, max: 1, date: 20});
    results.set('crew', {points: 0, max: 1, date: 10});
    assert.deepEqual(plan.render(results).map(a => a.dataset.skill), ['helm', 'nature', 'crew']);
    results.set('nature', {points: 1, max: 1, date: 30});
    results.set('crew', {points: 1, max: 1, date: 40});
    assert.deepEqual(plan.render(results).map(a => a.dataset.skill), ['helm', 'trim', 'nature']);
});

test('no questions or storage still allows a local choice and a lesson', () => {
    const plan = setup(true);
    assert.equal(plan.render(new Map(), [])[0].querySelector('.lesson').href, '/lesson');
    plan.select('trim');
    assert.equal(plan.render(new Map(), [])[0].querySelector('input').checked, true);
    assert.match(plan.status.textContent, /page only/);
});
