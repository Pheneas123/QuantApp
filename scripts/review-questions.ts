import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { questions } from '../src/features/quick-practice/data/questions';
import { guidedProblems, writtenProblems } from '../src/features/learning/data';
import { approve, itemFormatIssues, pendingReason, reviewables, serialise, validationPath, type ValidationFile } from './question-validation';

const { values, positionals } = parseArgs({ allowPositionals: true, options: {
  show: { type: 'boolean' }, approve: { type: 'boolean' }, 'all-pending': { type: 'boolean' },
  reviewer: { type: 'string' }, date: { type: 'string', default: new Date().toISOString().slice(0, 10) },
} });
const items = reviewables(questions, guidedProblems, writtenProblems);
const file: ValidationFile = existsSync(validationPath) ? JSON.parse(readFileSync(validationPath, 'utf8')) : {
  about: 'Questions that have been validated, written by "npm run review:questions". Delete a line to force a fresh review.', questions: {},
};
const pending = items.filter(item => pendingReason(item, file));

if (values.approve) {
  if (!values.reviewer) throw Error('Name who reviewed the questions with --reviewer.');
  if (values['all-pending'] === positionals.length > 0) throw Error('List the reviewed question IDs, or use --all-pending.');
  const unknown = positionals.filter(id => !items.some(item => item.id === id));
  if (unknown.length) throw Error(`Unknown questions: ${unknown.join(', ')}`);
  const chosen = values['all-pending'] ? pending : items.filter(item => positionals.includes(item.id));
  writeFileSync(validationPath, serialise(approve(chosen, file, values.date, values.reviewer), items.map(item => item.id)));
  console.log(`Recorded ${chosen.length} questions as validated by ${values.reviewer} on ${values.date}.`);
} else {
  console.log(`${items.length - pending.length} of ${items.length} questions are validated and unchanged. ${pending.length} need review.`);
  for (const item of pending) {
    console.log(`\n${item.id} (${item.mode}): ${pendingReason(item, file)}`);
    for (const issue of itemFormatIssues(item)) console.log(`  ! ${issue}`);
    if (values.show) {
      for (const field of item.fields) console.log(`  [${field.name}] ${field.text.replaceAll('\n', '\n    ')}`);
      if (item.keys.length) console.log(`  [correct answer] ${item.keys.map(key => key + 1).join(', ')}`);
    }
  }
}
