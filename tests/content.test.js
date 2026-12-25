import test from 'node:test';
import assert from 'node:assert/strict';
import {macroGroups, triggerGroups, groupsById, pdfUrl} from '../src/content.js';
const expected = [
 ['desires','ojala','influence'], ['emotions','evaluations'], ['possibility','doubt'],
 ['purpose','time','condition','concession'], ['antecedents','superlatives'], ['without','asif','manner','meaning'],
];
test('exactly 17 unique trigger groups in their specified six macro-groups', () => {
 assert.deepEqual(macroGroups.map(m=>m.groups), expected);
 const ids=macroGroups.flatMap(m=>m.groups);
 assert.equal(ids.length,17); assert.equal(new Set(ids).size,17);
 assert.deepEqual(new Set(triggerGroups.map(g=>g.id)),new Set(ids));
});
test('each reference group has a title, 1–3 previews, triggers and 2–3 examples', () => {
 for (const g of triggerGroups) {
  assert.ok(g.name && g.icon && g.color);
  assert.ok(g.preview.length >= 1 && g.preview.length <= 3);
  assert.ok(g.triggers.length); assert.ok(g.examples.length >=2 && g.examples.length<=3);
 }
});
test('grammatical distinctions and exceptions remain present', () => {
 assert.ok(groupsById.time.triggers.includes('antes de que'));
 assert.match(groupsById.time.note,/Antes de que takes the subjunctive/);
 assert.match(groupsById.possibility.note,/indicative/);
 assert.match(groupsById.doubt.note,/Negation alone does not trigger.*does not assert/);
 assert.match(groupsById.superlatives.note,/not always obligatory/);
 assert.match(groupsById.manner.note,/actual result/);
 assert.match(groupsById.asif.triggers.join(' '),/pluperfect/);
 assert.equal(groupsById.influence.triggers.length,16);
 assert.equal(groupsById.emotions.triggers.length,13);
 assert.ok(!triggerGroups.some(g=>g.triggers.some(t=>/a lo mejor|igual y/.test(t))));
 assert.equal(pdfUrl,'./docs/subjunctive-triggers-quick-reference.pdf');
});

import {guide, moods, times, match, rows, sequence} from '../src/guide.js';

test('all topics have bilingual guidance, valid cross-links and analyzable forms',()=>{
  assert.deepEqual(Object.keys(guide).sort(),Object.keys(groupsById).sort());
  for(const [id,a] of Object.entries(guide)) {
    assert.ok(moods[a.kind]);
    assert.equal(a.rule.length,2);
    assert.ok(a.rule.every(Boolean));
    assert.ok(a.related.every(r=>r!==id && guide[r]));
    assert.ok(a.examples.length>=2);
    for(const lang of [0,1]) {
      for(const [title,items] of rows(groupsById[id],lang)) {
        assert.ok(title && items.length && items.every(Boolean));
      }
    }
    for(const e of [...a.examples,...sequence]) {
      assert.ok(moods[e.mood] && times[e.tense] && e.verb);
      assert.equal(e.label.length,2);
      assert.equal(e.text.match(/\*[^*]+\*/g)?.length,1,e.text);
      assert.match(e.text,/\[.+?\]/);
    }
  }
  assert.equal(new Set(sequence.map(e=>e.tense)).size,4);
});
test('search handles accents, pronouns, inflected forms and multiple meanings',()=>{
  const hits = q=>Object.keys(guide).filter(id=>match(id,q));
  assert.deepEqual(hits(' OJALA '),['ojala']);
  assert.deepEqual(hits('me pidio que'),['influence']);
  assert.deepEqual(hits('les da miedo que'),['emotions']);
  assert.deepEqual(hits('mientras'),['time','condition']);
  assert.deepEqual(hits('siempre que'),['time','condition']);
  assert.deepEqual(hits('even though'),['concession']);
  assert.deepEqual(hits('as long as'),['condition']);
  assert.deepEqual(hits('zzzzz'),[]);
  assert.equal(hits('').length,17);
});
test('grouped lists retain the influence and emotion inventories',()=>{
  assert.deepEqual(rows(groupsById.influence,1).flatMap(r=>r[1]).sort(),[...groupsById.influence.triggers].sort());
  assert.equal(rows(groupsById.emotions,1)[1][1].length,13);
  assert.deepEqual(rows(groupsById.time,1)[1][1],['antes de que']);
});

import {notes} from '../src/guide.js';

test('bilingual usage notes and examples cover the main contrasts',()=>{
  for (const id of ['evaluations','doubt','time','condition']) {
    assert.equal(notes[id].length,2);
    assert.ok(notes[id].every(s=>s.trim().length>0));
  }
  for (const [id,verb,modes] of [
    ['desires','manejar',['inf','sub']],
    ['evaluations','vivir',['ind','sub']],
    ['time','terminar',['ind','sub']],
    ['meaning','estar',['ind','sub']]
  ]) {
    for(const mood of modes) assert.ok(guide[id].examples.some(e=>e.verb===verb && e.mood===mood));
  }
  assert.ok(guide.time.examples.some(e=>e.text.includes('antes de que') && e.mood==='sub' && e.tense==='past'));
  assert.ok(guide.doubt.examples.some(e=>e.text.includes('No sabía que') && e.mood==='ind'));
  for (const id of ['doubt','evaluations']) {
    for(const expression of groupsById[id].triggers)
      assert.ok(rows(groupsById[id],1).flatMap(r=>r[1]).includes(expression));
  }
});
