import './helpers.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { signPrivateUrl, isValidPrivateRequest, PRIVATE_PREFIX } from '../src/utils/privateFiles.js';
import { createPrintToken, verifyPrintToken, verifyCoverLetterPrintToken } from '../src/utils/printToken.js';
import { requirePlan } from '../src/middleware/requirePlan.js';
import Resume from '../src/models/Resume.js';

const parts = (url) => {
  const u = new URL(url, 'http://x');
  return [u.pathname.slice(PRIVATE_PREFIX.length), u.searchParams.get('expires'), u.searchParams.get('sig')];
};

test('signed links open only the file they were made for, until they expire', () => {
  const [name, expires, sig] = parts(signPrivateUrl(`${PRIVATE_PREFIX}thumb-Resume-1.png`));
  assert.ok(isValidPrivateRequest(name, expires, sig));
  assert.ok(!isValidPrivateRequest('thumb-Resume-2.png', expires, sig));
  assert.ok(!isValidPrivateRequest(name, String(Number(expires) + 86400), sig));
  assert.ok(!isValidPrivateRequest(name, expires, undefined));
  assert.ok(!isValidPrivateRequest(name, expires, sig, Number(expires) * 1000 + 1));
  assert.ok(!isValidPrivateRequest('../.env', expires, sig));
});

test('public and Cloudinary URLs are left alone; documents are signed on output', () => {
  for (const url of ['', '/uploads/a.webp', 'https://res.cloudinary.com/x/a.png']) {
    assert.equal(signPrivateUrl(url), url);
  }
  const doc = new Resume({ thumbnailUrl: `${PRIVATE_PREFIX}thumb-Resume-1.png` });
  assert.match(doc.toJSON().thumbnailUrl, /\?expires=\d+&sig=/);
  assert.equal(doc.thumbnailUrl, `${PRIVATE_PREFIX}thumb-Resume-1.png`);
});

test('print tokens are bound to one document and one type', () => {
  const token = createPrintToken('u1', 'r1');
  assert.equal(verifyPrintToken(token, 'r1').userId, 'u1');
  assert.throws(() => verifyPrintToken(token, 'r2'));
  assert.throws(() => verifyCoverLetterPrintToken(token, 'r1'));
});

test('requirePlan blocks lower plans', () => {
  let status;
  let passed = false;
  const res = { status: (s) => ((status = s), { json: () => {} }) };
  const guard = requirePlan(['premium'], 'no');
  guard({ user: { subscription: { plan: 'free' } } }, res, () => (passed = true));
  assert.deepEqual([status, passed], [403, false]);
  guard({ user: { subscription: { plan: 'premium' } } }, res, () => (passed = true));
  assert.ok(passed);
});
