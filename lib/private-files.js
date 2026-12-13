const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const privateDir = path.resolve(process.env.PRIVATE_UPLOAD_DIR || path.join(__dirname, '..', 'private_uploads'));
const publicDir = path.resolve(__dirname, '..', 'public');
const relativeToPublic = path.relative(publicDir, privateDir);
if (relativeToPublic === '' || (!relativeToPublic.startsWith('..' + path.sep) && relativeToPublic !== '..')) {
  throw new Error('PRIVATE_UPLOAD_DIR must be outside the public directory');
}

function isPdf(buffer) {
  return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
}

function isDocx(buffer) {
  if (!buffer.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]))) return false;
  const content = buffer.toString('latin1');
  return content.includes('[Content_Types].xml') && content.includes('word/document.xml');
}

function detectResumeType(file) {
  if (!file || !Buffer.isBuffer(file.buffer) || file.size > 5 * 1024 * 1024) return null;
  if (isPdf(file.buffer)) return { extension: 'pdf', mimeType: 'application/pdf' };
  if (isDocx(file.buffer)) return { extension: 'docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
  return null;
}

async function storePrivateFile(file, detected) {
  await fs.mkdir(privateDir, { recursive: true });
  const storedName = crypto.randomUUID() + '.' + detected.extension;
  await fs.writeFile(path.join(privateDir, storedName), file.buffer, { flag: 'wx', mode: 0o600 });
  return { storedName, originalName: file.originalname, mimeType: detected.mimeType, size: file.size };
}

async function removePrivateFile(storedName) {
  if (!storedName) return;
  try { await fs.unlink(path.join(privateDir, path.basename(storedName))); } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

module.exports = { privateDir, detectResumeType, storePrivateFile, removePrivateFile };
