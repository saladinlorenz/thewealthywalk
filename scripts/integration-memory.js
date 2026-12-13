const assert = require('node:assert/strict');

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const username = process.env.TEST_ADMIN_USERNAME;
const password = process.env.TEST_ADMIN_PASSWORD;
if (!username || !password) throw new Error('Set TEST_ADMIN_USERNAME and TEST_ADMIN_PASSWORD');

function applicationForm() {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: 'Integration Applicant', email: 'integration@example.test', whatsapp: '+000000000',
    country: 'Test Country', city: 'Test City', timezone: 'Africa/Lagos', adult: 'yes',
    experienceLevel: 'over5', platforms: 'CVAT projects', domains: 'Language and image data',
    education: 'University', hours: '20', computer: 'yes', internet: '100 Mbps', headset: 'yes',
    rate: '10', consent: 'yes'
  })) form.append(key, value);
  for (const [key, value] of Object.entries({
    language: 'French', dialect: 'Standard', readLevel: 'C1', writtenLevel: 'C1', spokenLevel: 'C1'
  })) form.append(key, value);
  for (const skill of ['image_boxes', 'text_ner', 'audio_transcription']) form.append('skill', skill);
  form.append('tool', 'CVAT');
  return form;
}

async function main() {
  const first = await fetch(base + '/join-annotator-network', { method: 'POST', body: applicationForm() });
  assert.equal(first.status, 200);
  assert.match(await first.text(), /application was received|candidature est reçue/i);

  const auth = 'Basic ' + Buffer.from(username + ':' + password).toString('base64');
  const list = await fetch(base + '/admin', { headers: { Authorization: auth } });
  assert.equal(list.status, 200);
  const listHtml = await list.text();
  const id = listHtml.match(/\/admin\?id=([a-f0-9]{24})/i)?.[1];
  assert.ok(id, 'candidate id should appear in admin');

  const testBody = new URLSearchParams({ specialty: 'image', applicant: id, q0: '0', q1: '1', q2: '2', q3: '1', q4: '1' });
  const testResponse = await fetch(base + '/annotator-test', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: testBody });
  assert.equal(testResponse.status, 200);
  assert.match(await testResponse.text(), /100%/);

  const detail = await fetch(base + '/admin?id=' + id, { headers: { Authorization: auth } });
  const detailHtml = await detail.text();
  assert.equal(detail.status, 200);
  assert.match(detailHtml, /100%/);
  assert.match(detailHtml, /Tested|Testé/);

  const postOptions = { headers: { Authorization: auth, 'content-type': 'application/x-www-form-urlencoded' } };
  const note = await fetch(base + '/admin/' + id + '/notes', { ...postOptions, method: 'POST', body: new URLSearchParams({ note: 'Integration note' }) });
  assert.equal(note.status, 200);
  const status = await fetch(base + '/admin/' + id + '/status', { ...postOptions, method: 'POST', body: new URLSearchParams({ status: 'validated' }) });
  assert.equal(status.status, 200);
  const validated = await fetch(base + '/admin?id=' + id, { headers: { Authorization: auth } });
  assert.match(await validated.text(), /Validated|Validé/);

  const duplicate = await fetch(base + '/join-annotator-network', { method: 'POST', body: applicationForm() });
  assert.equal(duplicate.status, 200);
  const duplicateAdmin = await fetch(base + '/admin', { headers: { Authorization: auth } });
  assert.equal((await duplicateAdmin.text()).match(/Integration Applicant/g)?.length, 1);

  const deleted = await fetch(base + '/admin/' + id + '/delete', { ...postOptions, method: 'POST' });
  assert.equal(deleted.status, 200);
  const afterDelete = await fetch(base + '/admin', { headers: { Authorization: auth } });
  assert.equal((await afterDelete.text()).includes('Integration Applicant'), false);
  console.log('integration-memory: application, admin score, test result, duplicate-email and delete behavior passed');
}

main().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
