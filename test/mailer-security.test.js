const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const nodemailer = require('nodemailer');

// Stream transport compiles the same message/envelope without network delivery.
const transport = nodemailer.createTransport({ streamTransport: true, buffer: true });
const message = { from: 'sender@example.test', subject: 'Account verification', text: 'Test-only verification link' };

test('GHSA-2rr7: a second domain cannot redirect an account email', async () => {
  for (const separator of [' ', '\t', '\u00a0', '\r\n ', '(comment)']) {
    const result = await transport.sendMail({ ...message, to: 'user@external.example' + separator + '@allowed.example' });
    assert.deepEqual(result.envelope.to, [], 'Ambiguous recipient must not name any mailbox');
  }
});

test('GHSA-7j7x: local-part comments and spacing cannot select a different mailbox', async () => {
  for (const to of ['user . name@example.test', 'user(x).name@example.test', 'user. (x)name@example.test']) {
    const result = await transport.sendMail({ ...message, to });
    assert.deepEqual(result.envelope.to, ['user.name@example.test']);
  }
  const ambiguous = await transport.sendMail({ ...message, to: 'user(x)name@example.test' });
  assert.deepEqual(ambiguous.envelope.to, []);
});

test('ordinary verification, reset and enquiry emails keep their recipients and reply-to', async () => {
  for (const subject of ['Verify your email address', 'Reset your password', 'Project enquiry']) {
    const result = await transport.sendMail({
      ...message, subject, to: 'candidate.name+fr@example.test',
      replyTo: { address: 'contact@example.test' }
    });
    assert.deepEqual(result.envelope.to, ['candidate.name+fr@example.test']);
    assert.match(result.message.toString(), /Reply-To: contact@example\.test/);
    assert.match(result.message.toString(), /Test-only verification link/);
  }
});

test('SMTP credentials come from the environment and encryption stays enabled', () => {
  const script = `
    const { mailer } = require('./lib/mailer');
    const o = mailer.options;
    console.log(JSON.stringify({
      authenticated: o.auth.user === process.env.SMTP_USER && o.auth.pass === process.env.SMTP_PASS,
      secure: o.secure, requireTLS: o.requireTLS
    }));
  `;
  for (const port of ['465', '587']) {
    const result = JSON.parse(execFileSync(process.execPath, ['-e', script], {
      cwd: require('node:path').resolve(__dirname, '..'),
      env: { ...process.env, SMTP_HOST: 'smtp.example.test', SMTP_PORT: port,
        SMTP_USER: 'sender@example.test', SMTP_PASS: 'dummy-test-value' },
      encoding: 'utf8'
    }));
    assert.equal(result.authenticated, true);
    assert.equal(result.secure, port === '465');
    assert.equal(result.requireTLS, port !== '465');
  }
});
