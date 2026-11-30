import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Deliberately outside uploads/, which express.static serves to anyone.
export const privateDir = path.join(__dirname, '../../private-uploads');
export const PRIVATE_PREFIX = '/uploads/private/';

fs.mkdirSync(privateDir, { recursive: true });

const SAFE_NAME = /^[A-Za-z0-9-]+\.(png|webp)$/;
const DAY_S = 24 * 60 * 60;

const signature = (name, expires) =>
  crypto
    .createHmac('sha256', process.env.JWT_SECRET)
    .update(`private-file:${name}:${expires}`)
    .digest('base64url');

// Adds an expiring signature to a stored private path; any other URL is
// returned untouched. The expiry is rounded to whole days so the URL stays
// the same between requests and the browser can cache the image.
export const signPrivateUrl = (url, now = Date.now()) => {
  if (!url?.startsWith(PRIVATE_PREFIX)) return url;
  const name = url.slice(PRIVATE_PREFIX.length).split('?')[0];
  const expires = (Math.floor(now / 1000 / DAY_S) + 2) * DAY_S;
  return `${PRIVATE_PREFIX}${name}?expires=${expires}&sig=${signature(name, expires)}`;
};

export const isValidPrivateRequest = (name, expires, sig, now = Date.now()) => {
  if (!SAFE_NAME.test(name || '') || typeof sig !== 'string') return false;
  if (!(Number(expires) * 1000 > now)) return false;
  const expected = Buffer.from(signature(name, Number(expires)));
  const actual = Buffer.from(sig);
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
};

export const servePrivateFile = (req, res) => {
  const { name } = req.params;
  if (!isValidPrivateRequest(name, req.query.expires, req.query.sig)) {
    return res.status(403).json({ message: 'Link is invalid or has expired' });
  }
  res.setHeader('Cache-Control', 'private, max-age=0, must-revalidate');
  res.sendFile(name, { root: privateDir }, (err) => {
    if (err && !res.headersSent) res.status(404).json({ message: 'File not found' });
  });
};

// Mongoose toJSON option: sign `field` whenever a document is sent to a client.
export const signedUrlJSON = (field) => ({
  transform: (_doc, ret) => {
    if (ret[field]) ret[field] = signPrivateUrl(ret[field]);
    return ret;
  },
});
