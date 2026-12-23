const assert = require('node:assert/strict');

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const username = process.env.TEST_ADMIN_USERNAME;
const password = process.env.TEST_ADMIN_PASSWORD;
if (!username || !password) throw new Error('Set TEST_ADMIN_USERNAME and TEST_ADMIN_PASSWORD');

function applicationForm() {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: 'Integration Applicant', email: 'integration@example.test', whatsapp: '+000000000',
    country: 'Test Country', city: 'Test City', timezone: 'Africa/Lagos', adult: 'yes', primarySpecialty: 'image',
    educationLevel: 'bachelor', diploma: 'Bachelor of Engineering', fieldOfStudy: 'Mechanical engineering', institution: 'Test University', graduationYear: '2020',
    professionalStatus: 'employed', currentOccupation: 'Mechanical engineer', industryExpertise: 'Automotive mechanics and industrial maintenance', professionalExperience: 'Industrial maintenance and inspection', annotationVolume: '5,000 images', qualityExperience: 'Peer review and inspection', projectExample: 'Technical drawings and machine parts',
    experienceLevel: 'over5', workerType: 'individual', instructionFollowing: 'excellent', platforms: 'CVAT projects', domains: 'Language and image data',
    education: 'University', hours: '20', computer: 'yes', internet: '100 Mbps', headset: 'yes',
    rate: '10', paymentMethod: 'paypal', sensitiveContentConsent: 'yes', password: 'StrongPassword!12', passwordConfirmation: 'StrongPassword!12', consent: 'yes'
  })) form.append(key, value);
  for (const [key, value] of Object.entries({
    language: 'French', dialect: 'Standard', native: 'yes', readLevel: 'C1', writtenLevel: 'C1', spokenLevel: 'C1'
  })) form.append(key, value);
  for (const skill of ['image_boxes', 'text_ner', 'audio_transcription']) form.append('skill', skill);
  form.append('tool', 'CVAT');
  form.append('cv', new Blob([]), '');
  return form;
}

async function main() {
  const first = await fetch(base + '/fr/join-annotator-network?utm_source=tiktok', { method: 'POST', body: applicationForm() });
  assert.equal(first.status, 200);
  assert.match(await first.text(), /application was received|candidature a bien été transmise|candidature enregistrée/i);

  const auth = 'Basic ' + Buffer.from(username + ':' + password).toString('base64');
  const list = await fetch(base + '/admin', { headers: { Authorization: auth } });
  assert.equal(list.status, 200);
  const listHtml = await list.text();
  const id = listHtml.match(/\/admin\?id=([a-f0-9]{24})/i)?.[1];
  assert.ok(id, 'candidate id should appear in admin');
  const detailBeforeActions = await fetch(base + '/admin?id=' + id, { headers: { Authorization: auth } });
  const detailBeforeActionsHtml = await detailBeforeActions.text();
  const csrf = detailBeforeActionsHtml.match(/name="_csrf" value="([a-f0-9]{64})"/)?.[1];
  assert.ok(csrf, 'admin page should include a CSRF token');
  const cookie = detailBeforeActions.headers.get('set-cookie')?.split(';')[0] || list.headers.get('set-cookie')?.split(';')[0];
  assert.ok(cookie, 'admin page should set a CSRF cookie');

  const unauthenticated = await fetch(base + '/admin');
  assert.equal(unauthenticated.status, 401);
  const csrfRejected = await fetch(base + '/admin/' + id + '/status', { method: 'POST', headers: { Authorization: auth, 'content-type': 'application/x-www-form-urlencoded', Cookie: cookie }, body: new URLSearchParams({ status: 'validated' }) });
  assert.equal(csrfRejected.status, 403);

  const testBody = new URLSearchParams({ specialty: 'image', applicant: id, q0: '0', q1: '1', q2: '2', q3: '1', q4: '1' });
  const testResponse = await fetch(base + '/annotator-test', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: testBody });
  assert.equal(testResponse.status, 200);
  assert.match(await testResponse.text(), /100%/);

  const detail = await fetch(base + '/admin?id=' + id, { headers: { Authorization: auth } });
  const detailHtml = await detail.text();
  assert.equal(detail.status, 200);
  assert.match(detailHtml, /Automotive mechanics and industrial maintenance/);
  assert.doesNotMatch(detailHtml, /100%/);
  assert.match(detailHtml, /Source · TikTok/);

  const postOptions = { headers: { Authorization: auth, Cookie: cookie, 'content-type': 'application/x-www-form-urlencoded' } };
  const note = await fetch(base + '/admin/' + id + '/notes', { ...postOptions, method: 'POST', body: new URLSearchParams({ _csrf: csrf, note: 'Integration note' }) });
  assert.equal(note.status, 200);
  const status = await fetch(base + '/admin/' + id + '/status', { ...postOptions, method: 'POST', body: new URLSearchParams({ _csrf: csrf, status: 'validated' }) });
  assert.equal(status.status, 200);
  const validated = await fetch(base + '/admin?id=' + id, { headers: { Authorization: auth } });
  assert.match(await validated.text(), /Validated|Validé/);

  const duplicate = await fetch(base + '/join-annotator-network', { method: 'POST', body: applicationForm() });
  assert.equal(duplicate.status, 200);
  const duplicateAdmin = await fetch(base + '/admin', { headers: { Authorization: auth } });
  assert.equal((await duplicateAdmin.text()).match(/Integration Applicant/g)?.length, 1);

  const deleted = await fetch(base + '/admin/' + id + '/delete', { ...postOptions, method: 'POST', body: new URLSearchParams({ _csrf: csrf }) });
  assert.equal(deleted.status, 200);
  const afterDelete = await fetch(base + '/admin', { headers: { Authorization: auth } });
  assert.equal((await afterDelete.text()).includes('Integration Applicant'), false);
  console.log('integration-memory: application, admin score, demo isolation, duplicate-email and delete behavior passed');
}

main().catch(error => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
