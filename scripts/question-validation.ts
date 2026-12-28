import { createHash } from 'node:crypto';
import type { MultipleChoiceQuestion } from '../src/features/quick-practice/data/schema';
import type { GuidedProblem, WrittenProblem } from '../src/features/learning/schema';
import { formatIssues } from './question-format';

/** One learner-facing text and whether its container keeps line breaks. */
export type Field = { name: string; text: string; multiline?: boolean };
/** Everything a reviewer reads for one item. `keys` are the canonical answers. */
export type Reviewable = { id: string; mode: 'quick' | 'guided' | 'written'; fields: Field[]; keys: number[] };
export type ValidationRecord = { content: string; validated: string; reviewer: string };
export type ValidationFile = { about: string; questions: Record<string, ValidationRecord> };
export type PendingReason = 'never validated' | 'changed since it was validated';

export const validationPath = 'content/question-validation.json';

const list = (name: string, texts: readonly string[] = [], multiline = false): Field[] =>
  texts.map((text, i) => ({ name: `${name} ${i + 1}`, text, multiline }));
const optional = (name: string, text?: string, multiline = false): Field[] => text ? [{ name, text, multiline }] : [];

export function reviewables(quick: readonly MultipleChoiceQuestion[], guided: readonly GuidedProblem[], written: readonly WrittenProblem[]): Reviewable[] {
  return [
    ...quick.map((q): Reviewable => ({ id: q.id, mode: 'quick', keys: [q.correctAnswer], fields: [
      { name: 'prompt', text: q.prompt }, ...list('answer', q.answers), ...optional('explanation', q.explanation),
      ...optional('worked solution', q.workedSolution, true), ...list('hint', q.hints),
    ] })),
    ...guided.map((p): Reviewable => ({ id: p.id, mode: 'guided', keys: p.parts.map(part => part.correctAnswer), fields: [
      { name: 'title', text: p.title }, { name: 'statement', text: p.statement, multiline: true }, ...optional('assumptions', p.assumptions),
      ...p.parts.flatMap((part, i) => [
        { name: `part ${i + 1} prompt`, text: part.prompt }, ...list(`part ${i + 1} answer`, part.answers),
        { name: `part ${i + 1} explanation`, text: part.explanation }, ...list(`part ${i + 1} hint`, part.hints),
      ]),
      { name: 'solution', text: p.solution, multiline: true }, ...list('hint', p.hints),
    ] })),
    ...written.map((p): Reviewable => ({ id: p.id, mode: 'written', keys: [], fields: [
      { name: 'title', text: p.title }, { name: 'statement', text: p.statement, multiline: true }, ...optional('assumptions', p.assumptions),
      ...list('subpart', p.subparts), { name: 'solution', text: p.solution, multiline: true },
      ...list('criterion', p.criteria), ...list('hint', p.hints),
    ] })),
  ];
}

/**
 * Fingerprint of what was reviewed. Any edit to the wording, notation, choices, answer key, explanation
 * or hints changes it. Taxonomy, objective mappings and Reference links do not.
 */
export function contentHash(item: Reviewable): string {
  return createHash('sha256').update(JSON.stringify([item.fields.map(f => [f.name, f.text]), item.keys])).digest('hex').slice(0, 16);
}

export function pendingReason(item: Reviewable, file: ValidationFile): PendingReason | null {
  const record = Object.hasOwn(file.questions, item.id) ? file.questions[item.id] : undefined;
  if (!record) return 'never validated';
  return record.content === contentHash(item) ? null : 'changed since it was validated';
}

export function itemFormatIssues(item: Reviewable): string[] {
  return item.fields.flatMap(f => formatIssues(f.text, item.id, f.multiline).map(issue => `${f.name}: ${issue}`));
}

/** Record the listed items as validated. Items with presentation problems are refused. */
export function approve(items: readonly Reviewable[], file: ValidationFile, validated: string, reviewer: string): ValidationFile {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(validated)) throw Error(`Invalid date: ${validated}`);
  if (!reviewer.trim()) throw Error('A reviewer is required');
  const questions = { ...file.questions };
  for (const item of items) {
    const issues = itemFormatIssues(item);
    if (issues.length) throw Error(`${item.id} is not ready to approve:\n  ${issues.join('\n  ')}`);
    questions[item.id] = { content: contentHash(item), validated, reviewer };
  }
  return { ...file, questions };
}

/** One line per item in bank order, so a diff shows exactly which questions were validated. */
export function serialise(file: ValidationFile, order: readonly string[]): string {
  const rows = order.filter(id => Object.hasOwn(file.questions, id)).map(id => `    ${JSON.stringify(id)}: ${JSON.stringify(file.questions[id])}`);
  return `{\n  "about": ${JSON.stringify(file.about)},\n  "questions": {\n${rows.join(',\n')}\n  }\n}\n`;
}
