import katex from 'katex';
import { inlineSegments, textSegments } from '../src/components/textSegments';

/**
 * Presentation checks for one bank text field. These catch notation that would look wrong on screen;
 * they cannot judge whether the mathematics or the wording is right.
 */

// Order-book and venue labels, not mathematical variables.
const plainLabels: Record<string, RegExp> = {
  'fin-markets-crossed-arbitrage': /\b[AB]\b/g,
  'fin-micro-priority': /\b[ABC]\b/g,
};
const maths = /\$\$[\s\S]*?\$\$|\$[^$]*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g;
const table = /(^\|.+\|\n\|[ :|\-]+\|\n(?:\|.+\|(?:\n|$))+)/gm;
// Notation that belongs in LaTeX (or in inline code) whenever it appears in prose.
const proseNotation: [RegExp, string][] = [
  [/(?!−)[\u0370-\u03ff\u2070-\u209f\u2100-\u214f\u2190-\u22ff²³¹×÷±·′]/, 'mathematical symbol outside LaTeX'],
  [/[\\_^=<>{}|]/, 'notation outside LaTeX or inline code'],
  [/(?<![A-Za-z])[-−]\d(?![\d.,]*%)/, 'negative number outside LaTeX'],
  [/(?<![£\d.,])\b\d+\/\d+/, 'fraction outside LaTeX'],
  [/(?<![\p{L}\d_'’-])[b-hj-zB-HJ-Z](?![\p{L}\d_'’-])/u, 'single-letter variable outside LaTeX'],
  [/(?<!\p{L})\p{L}\(/u, 'function notation outside LaTeX'],
];
const plainNames = /C\+\+(?:\d\d)?|\bi\.i\.d\.|\ba\.[es]\.|\be\.g\.|\bi\.e\.|\b\d+\.x\b/gi;

function mathsBody(source: string): { body: string; displayMode: boolean } {
  if (source.startsWith('$$')) return { body: source.slice(2, -2), displayMode: true };
  if (source.startsWith('$')) return { body: source.slice(1, -1), displayMode: false };
  return { body: source.slice(2, -2), displayMode: source.startsWith('\\[') };
}

export function formatIssues(text: string, itemId = '', multiline = false): string[] {
  const issues = new Set<string>();
  if (/^\s*[-−]?\d[\d.,]*\s*$/.test(text)) issues.add('bare number that should be set in LaTeX');
  for (const segment of textSegments(text)) {
    if (segment.kind === 'code') continue;
    if (segment.text.includes('```')) issues.add('code fence that does not open and close on its own line');
    // The screen collapses single newlines in most fields, so lines would run together.
    if (!multiline && segment.text.replace(table, '').trim().includes('\n')) issues.add('line break that collapses on screen');
    for (const part of inlineSegments(segment.text)) {
      if (part.kind === 'code') continue;
      for (const [source] of part.text.matchAll(maths)) {
        const { body, displayMode } = mathsBody(source);
        try { katex.renderToString(body, { throwOnError: true, strict: 'error', displayMode }); }
        catch (error) { issues.add(`invalid LaTeX ${source}: ${(error as Error).message.split('\n')[0]}`); }
        if (/[^\x00-\x7f]/.test(body.replace(/\\text\{[^{}]*\}/g, ''))) issues.add(`character that should be a LaTeX command in ${source}`);
        const words = body.replace(/\\(?:operatorname|mathrm|text|mathbf|mathcal|mathbb|begin|end)\{[^{}]*\}/g, ' ')
          .replace(/\\[A-Za-z]+/g, ' ').match(/[a-z]{4,}/g);
        if (words) issues.add(`word set as variables in ${source}: ${words.join(', ')}`);
      }
      let prose = part.text.replace(maths, '\u25a1').replace(table, ' ').replace(plainNames, ' ');
      if (plainLabels[itemId]) prose = prose.replace(plainLabels[itemId], ' ');
      if (prose.includes('$')) issues.add('unpaired dollar sign');
      if (prose.includes('`')) issues.add('unpaired backtick');
      for (const [pattern, message] of proseNotation) {
        const match = pattern.exec(prose);
        if (match) issues.add(`${message}: “${prose.slice(Math.max(0, match.index - 15), match.index + 15).trim()}”`);
      }
    }
  }
  return [...issues];
}
