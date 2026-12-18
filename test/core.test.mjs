import test from 'node:test';
import assert from 'node:assert/strict';
import {makeCards,annotate,summarize,selectCards,worksheet} from '../core.mjs';
test('unanswered questions and one-sentence notes are accepted without scoring',()=>{
  const cards=makeCards('Could this help?'); assert.equal(cards.length,1);
  assert.equal(cards[0].role,'unclassified'); assert.equal(summarize(cards).unclassified,1);
});
test('no punctuation or English-language sentence heuristic is imposed',()=>{
  assert.equal(makeCards('एक विचार\n中文想法\n🙂')[2].text,'🙂');
});
test('blank input is an empty worksheet and CRLF does not create ghost statements',()=>{
  assert.deepEqual(makeCards(' \r\n\n'),[]);
  assert.deepEqual(makeCards(' First\r\n\r\nSecond ').map(c=>c.text),['First','Second']);
});
test('role and context change only the selected statement without mutating old state',()=>{
  const old=makeCards('Could this help?\nI saw a delay.');
  const next=annotate(old,2,{role:'observation',context:'One local test.'});
  assert.equal(old[1].role,'unclassified'); assert.equal(next[0].role,'unclassified');
  assert.equal(next[1].context,'One local test.');
});
test('observations remain unverified and missing context is explicit in export',()=>{
  const cards=annotate(makeCards('The queue was short.'),1,{role:'observation'});
  const s=worksheet({cards}); assert.match(s,/Reported observation/);
  assert.match(s,/not verified facts/); assert.match(s,/\(not supplied\)/);
  assert.equal(summarize(cards).withoutContext,1);
});
test('filtering does not discard annotations or renumber statement IDs',()=>{
  const cards=annotate(makeCards('A\nB'),2,{role:'question'});
  assert.deepEqual(selectCards(cards,'question').map(c=>c.id),[2]);
  assert.equal(selectCards(cards,'all').length,2);
});
test('maximum counts and lengths are enforced without truncating text',()=>{
  assert.equal(makeCards(Array(24).fill('x').join('\n')).length,24);
  assert.throws(()=>makeCards(Array(25).fill('x').join('\n')),RangeError);
  assert.throws(()=>makeCards('x'.repeat(1001)),RangeError);
  assert.throws(()=>makeCards('x'.repeat(24001)),RangeError);
  assert.throws(()=>annotate(makeCards('x'),1,{context:'x'.repeat(801)}),RangeError);
});
test('unknown roles, missing IDs and prototype property names are rejected',()=>{
  const c=makeCards('x');
  for(const role of ['fact','toString','__proto__']) assert.throws(()=>annotate(c,1,{role}),RangeError);
  assert.throws(()=>annotate(c,2,{role:'question'}),RangeError);
  assert.throws(()=>annotate(c,1,{text:'replace'}),RangeError);
  assert.throws(()=>selectCards(c,'fact'),RangeError);
});
test('export retains exact statement text and indents multiline context as user content',()=>{
  const cards=annotate(makeCards('<script>alert(1)</script>'),1,{context:'first\nsecond'});
  const s=worksheet({title:'Example',source:'Reader notes',cards});
  assert.match(s,/  <script>alert\(1\)<\/script>/); assert.match(s,/  first\n  second/);
});
test('summaries count distinct roles without turning them into correctness judgments',()=>{
  let c=makeCards('A\nB\nC'); c=annotate(c,1,{role:'proposal'}); c=annotate(c,2,{role:'question'});
  assert.deepEqual(summarize(c),{total:3,unclassified:1,question:1,proposal:1,observation:0,withoutContext:3});
});
