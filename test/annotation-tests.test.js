const test = require('node:test');
const assert = require('node:assert/strict');
const { publicTest, gradeTest } = require('../lib/annotation-tests');

test('public mini-test does not expose answer keys', () => {
  const questions = publicTest('audio', 'en');
  assert.equal(questions.length, 5);
  assert.equal(Object.hasOwn(questions[0], 'answer'), false);
  assert.equal(gradeTest('audio', { q0: '0', q1: '0', q2: '0', q3: '0', q4: '0' }).percent, 100);
  assert.equal(gradeTest('audio', { q0: '1', q1: '0', q2: '0', q3: '0', q4: '0' }).percent, 80);
});
