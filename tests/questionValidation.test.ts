import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { MultipleChoiceQuestion } from '../src/features/quick-practice/data/schema.ts';
import type { GuidedProblem, WrittenProblem } from '../src/features/learning/schema.ts';
import { questions } from '../src/features/quick-practice/data/questions.ts';
import { guidedProblems, writtenProblems } from '../src/features/learning/data/index.ts';
import { inlineSegments } from '../src/components/textSegments.ts';
import { formatIssues } from '../scripts/question-format.ts';
import { approve, itemFormatIssues, pendingReason, reviewables, serialise, validationPath, type ValidationFile } from '../scripts/question-validation.ts';

const source = readFileSync(validationPath, 'utf8');
const file: ValidationFile = JSON.parse(source);
const items = reviewables(questions, guidedProblems, writtenProblems);

test('every question is validated and unchanged since its validation', () => {
  const pending = items.flatMap(item => { const reason = pendingReason(item, file); return reason ? [`${item.id}: ${reason}`] : []; });
  assert.deepEqual(pending, [], 'Review these questions, then record them with "npm run review:questions -- --approve"');
});

test('the validation file lists each current question once, in bank order, with a date and reviewer', () => {
  const ids = items.map(item => item.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(Object.keys(file.questions).filter(id => !ids.includes(id)), [], 'records without a question');
  assert.equal(source, serialise(file, ids));
  for (const [id, record] of Object.entries(file.questions)) {
    assert.match(record.validated, /^\d{4}-\d{2}-\d{2}$/, id);
    assert.ok(record.reviewer.trim(), id);
  }
});

test('every question passes the presentation checks', () => {
  assert.deepEqual(items.flatMap(item => itemFormatIssues(item).map(issue => `${item.id}: ${issue}`)), []);
});

test('any change a learner could see needs a new review; metadata changes do not', () => {
  const [q] = questions, guided = guidedProblems[0], written = writtenProblems[0];
  const reason = (quick: object = q, g: object = guided, w: object = written) =>
    reviewables([quick as MultipleChoiceQuestion], [g as GuidedProblem], [w as WrittenProblem]).map(item => pendingReason(item, file));
  assert.deepEqual(reason(), [null, null, null]);
  const stale = 'changed since it was validated';
  for (const change of [{ prompt: `${q.prompt} ` }, { answers: [...q.answers].reverse() }, { correctAnswer: (q.correctAnswer + 1) % 4 }, { explanation: 'New.' }, { hints: ['New.'] }]) {
    assert.equal(reason({ ...q, ...change })[0], stale, Object.keys(change)[0]);
  }
  assert.equal(reason({ ...q, objectiveIds: [], tags: ['new'], difficulty: 'hard' })[0], null);
  const [part, ...rest] = guided.parts;
  assert.equal(reason(q, { ...guided, parts: [{ ...part, correctAnswer: (part.correctAnswer + 1) % 4 }, ...rest] })[1], stale);
  assert.equal(reason(q, guided, { ...written, solution: `${written.solution}.` })[2], stale);
  assert.equal(pendingReason({ ...items[0], id: 'brand-new' }, file), 'never validated');
});

test('approving records only the listed questions and refuses badly formatted ones', () => {
  const [first, second] = items, empty: ValidationFile = { about: '', questions: {} };
  const approved = approve([first], empty, '2026-12-28', 'Reviewer');
  assert.equal(pendingReason(first, approved), null);
  assert.equal(pendingReason(second, approved), 'never validated');
  assert.deepEqual(empty.questions, {});
  assert.throws(() => approve([{ ...first, fields: [{ name: 'prompt', text: 'Find x² now.' }] }], empty, '2026-12-28', 'Reviewer'), /not ready/);
  assert.throws(() => approve([first], empty, 'today', 'Reviewer'), /Invalid date/);
  assert.throws(() => approve([first], empty, '2026-12-28', ' '), /reviewer/i);
});

test('presentation checks find raw notation and accept properly formatted text', () => {
  for (const bad of ['Find x² now.', 'Let σ be known.', 'Let n be large.', 'If P(A) is known.', 'Use a_1 here.', 'Take n = 3.', 'It is 3/4.', 'The value is -2.', '0.25', 'An unpaired $ sign.', 'An unpaired ` tick.', '$\\notacommand{x}$', '$\\frac{1}{$', '$x²$', '$mean(X)$', 'First line\nsecond line']) {
    assert.ok(formatIssues(bad).length, bad);
  }
  for (const good of ['Let $n$ be large, with $P(A)=3/4$.', '$-2$', 'It costs £5, a change of −20%.', 'In C++20, `v[i] = 3` compiles.', 'A Lévy process with i.i.d. increments, a.s.', 'What is printed?\n```python\nprint(x_1)\n```', '$x$ is a real number.', '\\(x^2\\) and \\[y^2\\]']) {
    assert.deepEqual(formatIssues(good), [], good);
  }
});

test('inline code is split from prose, and an unpaired backtick stays text', () => {
  assert.deepEqual(inlineSegments('Call `f($x)` now'), [{ kind: 'text', text: 'Call ' }, { kind: 'code', text: 'f($x)' }, { kind: 'text', text: ' now' }]);
  assert.deepEqual(inlineSegments('plain $x$'), [{ kind: 'text', text: 'plain $x$' }]);
  assert.deepEqual(inlineSegments('one ` tick'), [{ kind: 'text', text: 'one ` tick' }]);
});
