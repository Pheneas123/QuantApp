import { textSegments } from '../src/components/textSegments';

/** The answer without its presentation markup, for comparison with independently calculated values and program output. */
export const plainAnswer = (answer: string) =>
  textSegments(answer).map(s => s.text).join('').replace(/[$`]/g, '').trim();
