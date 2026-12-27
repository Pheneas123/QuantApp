import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import katex from 'katex';
import { questions, categories } from '../src/features/quick-practice/data/questions';
import { stage3aQuestions } from '../src/features/quick-practice/data/bank/stage3a';
import { knowledge, knowledgeIdSet } from '../src/data/knowledge';
import { objectives, guidedProblems, writtenProblems, quickMappings } from '../src/features/learning/data';
import { choiceIdentity } from '../src/features/learning/schema';
import { beginQuickPractice, selectAnswer, submitAnswer, submitUnsure } from '../src/features/quick-practice/session';
import { textSegments } from '../src/components/textSegments';
import { parseAttempts } from '../src/features/quick-practice/progress';
import { updateSchedule, objectiveEvidence, type ReviewEvent } from '../src/features/learning/scheduling';
const baseline = JSON.parse(readFileSync('tests/fixtures/stage3a-baseline.json','utf8'));
const ledger = JSON.parse(readFileSync('tests/fixtures/stage3a-review-ledger.json','utf8'));
const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
// Finance hints and Reference links were added after these baselines; every other field must still match.
const withoutStudyAids = (record: { id: string; category?: string } | undefined) => {
 if (record?.category !== 'Finance' || !record.id.startsWith('fin-')) return record;
 const { hints: _hints, knowledgeIds: _knowledgeIds, ...original } = record as Record<string, unknown>;
 return original;
};
test('Stage 3A preserves every complete baseline record and mapping, including all 450 MCQs',()=>{
 assert.equal(stage3aQuestions.length,35);assert.equal(questions.length,485);
 assert.deepEqual(categories.map(c=>questions.filter(q=>q.category===c).length),[55,55,55,55,55,100,55,55]);
 assert.deepEqual(categories.map(c=>stage3aQuestions.filter(q=>q.category===c).length),[5,5,5,5,5,0,5,5]);
 assert.equal(Object.keys(baseline.questions).length,450);
 for(const [key,records] of Object.entries({questions,knowledge,objectives,guidedProblems,writtenProblems})) {
  for(const [id,expected] of Object.entries(baseline[key]))assert.equal(hash(withoutStudyAids(records.find(r=>r.id===id))),expected,key+'/'+id);
 }
 for(const [id,expected]of Object.entries(baseline.mappings))assert.equal(hash(quickMappings[id]),expected,id);
 assert.equal(guidedProblems.length,6);assert.equal(writtenProblems.length,6);assert.equal(objectives.length,108);
 assert.equal(Object.keys(baseline.objectives).length,102);
 assert.equal(Object.keys(baseline.knowledge).length,170);assert.equal(knowledge.length,244);
});
test('every Stage 3A item has all-choice evidence, reviewed assembled mappings, usable references and valid TeX',()=>{
 assert.equal(ledger.length,35);assert.equal(new Set(ledger.map((r:{id:string})=>r.id)).size,35);
 for(const q of stage3aQuestions){
  assert.equal(new Set(q.answers.map(choiceIdentity)).size,4,q.id);
  const assembled=questions.find(item=>item.id===q.id)!;assert.deepEqual(assembled.objectiveIds,q.objectiveIds,q.id);
  assert.deepEqual(quickMappings[q.id],{objectiveIds:q.objectiveIds,familyId:q.familyId});
  for(const id of q.objectiveIds)assert.ok(objectives.some(o=>o.id===id),q.id);
  for(const id of q.knowledgeIds)assert.ok(knowledgeIdSet.has(id),q.id);
  const review=ledger.find((r:{id:string})=>r.id===q.id);assert.ok(review,q.id);
  for(const key of ['difficultyRationale','verificationBasis','overlapReview','objectiveReview','hintReferenceReview','verificationMethod','assumptionsChecked'])assert.ok(review[key]?.trim(),q.id+'/'+key);
  assert.deepEqual(review.objectiveIds,q.objectiveIds);assert.deepEqual(review.knowledgeIds,q.knowledgeIds);assert.equal(review.familyId,q.familyId);assert.equal(review.difficulty,q.difficulty);
  assert.deepEqual(review.choices.map((c:{canonicalIndex:number})=>c.canonicalIndex).sort(),[0,1,2,3]);
  assert.equal(review.choices.length,4);assert.equal(review.choices.filter((c:{accepted:boolean})=>c.accepted).length,1);
  for(const c of review.choices){assert.equal(c.answer,q.answers[c.canonicalIndex]);assert.equal(c.accepted,c.canonicalIndex===q.correctAnswer);assert.ok(c.review.trim());}
  for(const text of [q.prompt,...q.answers,q.explanation,...q.hints])for(const segment of textSegments(text).filter(s=>s.kind==='text')){
   assert.ok(!segment.text.includes('```'),q.id);
   for(const m of segment.text.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$]*?)\$/g))assert.doesNotThrow(()=>katex.renderToString(m[1]??m[2],{throwOnError:true}),q.id);
  }
 }
});
test('all 35 new identities retain shuffled canonical grading, legacy attempts and assisted review provenance',()=>{
 const legacy={id:'legacy',questionId:'prob-001',correct:true,selectedAnswer:1,at:'2026-10-01T12:00:00Z'};
 for(const item of stage3aQuestions)for(const random of [()=>0,()=>.3,()=>.99]){
  const state=beginQuickPractice([item],random);
  const result=submitAnswer(selectAnswer(state,item.correctAnswer),'new','2026-10-19T12:00:00Z');
  assert.equal(result.submitted?.result,'correct');assert.equal(result.submitted?.displayedAnswer,state.queue[0].answerOrder.indexOf(item.correctAnswer));
  assert.deepEqual(parseAttempts(JSON.stringify([legacy,result.submitted]))[0],legacy);
  assert.equal(submitAnswer(selectAnswer(state,(item.correctAnswer+1)%4),'wrong','2026-10-19T12:01:00Z').submitted?.result,'incorrect');
  assert.equal(submitUnsure(state,'unsure','2026-10-19T12:02:00Z').submitted?.result,'unsure');
  const event:ReviewEvent={id:'review-'+item.id,mode:'quick',itemId:item.id,at:'2026-10-19T12:00:00Z',outcome:'correct',hints:1,objectiveIds:item.objectiveIds,provenance:'assessed'};
  const schedule=updateSchedule(undefined,event);assert.equal(schedule.successes,0);assert.equal(objectiveEvidence(item.objectiveIds[0],[event]).hintAssisted,1);
 }
});
