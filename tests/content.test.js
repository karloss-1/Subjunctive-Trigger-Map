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
 assert.equal(pdfUrl,null);
});
