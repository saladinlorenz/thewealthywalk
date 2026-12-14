const nodemailer = require('nodemailer');

const contactEmail = 'hello@thewealthywalk.com';
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
const port = Number(SMTP_PORT || 465);

const mailer = SMTP_HOST && SMTP_USER && SMTP_PASS && nodemailer.createTransport({
  host: SMTP_HOST,
  port,
  secure: port === 465,
  requireTLS: port !== 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS },
  connectionTimeout: 10000,
  socketTimeout: 20000
});

module.exports = { mailer, contactEmail };
