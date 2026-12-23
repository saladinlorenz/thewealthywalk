const MAX_BODY_BYTES = 6 * 1024 * 1024;

function parseHeaderBlock(block) {
  const headers = {};
  block.toString('latin1').split('\r\n').forEach(line => {
    const index = line.indexOf(':');
    if (index > 0) headers[line.slice(0, index).trim().toLowerCase()] = line.slice(index + 1).trim();
  });
  return headers;
}

function parseDisposition(value) {
  const params = {};
  for (const match of value.matchAll(/;\s*([^=]+)="([^"]*)"/g)) params[match[1]] = match[2];
  return params;
}

function addField(body, name, value) {
  if (Object.hasOwn(body, name)) body[name] = Array.isArray(body[name]) ? [...body[name], value] : [body[name], value];
  else body[name] = value;
}

function multipartForm(req, res, next) {
  if (!req.headers['content-type']?.startsWith('multipart/form-data')) return next();
  const match = req.headers['content-type'].match(/boundary="?([^";]+)"?/i);
  if (!match) return res.status(400).send('Invalid multipart request');

  const chunks = [];
  let total = 0;
  req.on('data', chunk => {
    total += chunk.length;
    if (total <= MAX_BODY_BYTES) chunks.push(chunk);
  });
  req.on('end', () => {
    if (total > MAX_BODY_BYTES) return res.status(413).send('Form payload too large');
    const body = {};
    const files = {};
    const boundary = Buffer.from('--' + match[1]);
    const raw = Buffer.concat(chunks);
    let cursor = raw.indexOf(boundary);
    while (cursor !== -1) {
      const partStart = cursor + boundary.length;
      if (raw.slice(partStart, partStart + 2).equals(Buffer.from('--'))) break;
      const contentStart = raw.indexOf(Buffer.from('\r\n\r\n'), partStart);
      if (contentStart === -1) break;
      const headers = parseHeaderBlock(raw.slice(partStart + 2, contentStart));
      const dataStart = contentStart + 4;
      const nextBoundary = raw.indexOf(boundary, dataStart);
      if (nextBoundary === -1) break;
      const dataEnd = nextBoundary - 2;
      const disposition = parseDisposition(headers['content-disposition'] || '');
      if (disposition.name) {
        const data = raw.slice(dataStart, Math.max(dataStart, dataEnd));
        if (disposition.filename === '' && data.length === 0) {
          // Browsers submit an empty file part when the optional CV is omitted.
          cursor = nextBoundary;
          continue;
        }
        if (disposition.filename !== undefined) {
          files[disposition.name] = {
            originalname: disposition.filename,
            mimetype: headers['content-type'] || 'application/octet-stream',
            size: data.length,
            buffer: data
          };
        } else {
          addField(body, disposition.name, data.toString('utf8'));
        }
      }
      cursor = nextBoundary;
    }
    req.body = body;
    req.files = files;
    next();
  });
  req.on('error', next);
}

module.exports = { multipartForm, MAX_BODY_BYTES };
