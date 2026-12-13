const crypto = require('crypto');
const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
rl.question('Admin password (input is visible in this terminal): ', password => {
  const salt = crypto.randomBytes(16).toString('hex');
  const key = crypto.scryptSync(password, salt, 64);
  console.log('ADMIN_PASSWORD_HASH=scrypt$' + salt + '$' + key.toString('base64'));
  rl.close();
});
