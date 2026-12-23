const test = require('node:test');
const assert = require('node:assert/strict');
const { scoreApplication } = require('../lib/scoring');

test('score without a test is partial out of 60', () => {
  const score = scoreApplication({
    values: { experienceLevel: 'over5', hours: '20', computer: 'yes', headset: 'yes' },
    languages: [{ readLevel: 'Native', writtenLevel: 'C2', spokenLevel: 'Native' }]
  });
  assert.equal(score.max, 60);
  assert.equal(score.partial, true);
  assert.equal(score.components.test, null);
  assert.equal(score.total, 60);
});

test('test result contributes up to 40 points', () => {
  const score = scoreApplication({
    values: { experienceLevel: 'beginner', hours: '1', computer: 'no', headset: 'no' },
    languages: [{ readLevel: 'A1', writtenLevel: 'A1', spokenLevel: 'A1' }],
    testPercent: 100
  });
  assert.equal(score.max, 100);
  assert.equal(score.components.test, 40);
  assert.equal(score.total, 45);
});

test('adding a secondary language never lowers the primary language score', () => {
  const languages = ['C2','A1'].map(level => ({readLevel:level,writtenLevel:level,spokenLevel:level}));
  assert.equal(scoreApplication({languages}).components.languages,20);
});
