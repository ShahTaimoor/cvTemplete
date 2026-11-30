import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import sharp from 'sharp';
import { signInAs, userId } from './helpers.js';
import uploadRoutes from '../src/routes/uploadRoutes.js';
import { privateDir, PRIVATE_PREFIX } from '../src/utils/privateFiles.js';

test('photos stay public, receipts are stored privately, fakes are rejected', async (t) => {
  signInAs(t);
  const app = express();
  app.use(cookieParser(), uploadRoutes);
  const server = app.listen(0);
  await new Promise((r) => server.once('listening', r));
  t.after(() => server.close());

  const send = async (route, field, bytes) => {
    const form = new FormData();
    form.append(field, new Blob([bytes], { type: 'image/png' }), '../../evil.png');
    const res = await fetch(`http://127.0.0.1:${server.address().port}${route}`, {
      method: 'POST',
      headers: { cookie: `token=${jwt.sign({ id: userId }, process.env.JWT_SECRET)}` },
      body: form,
    });
    return { status: res.status, text: await res.text() };
  };
  const png = await sharp({ create: { width: 4, height: 4, channels: 3, background: '#fff' } }).png().toBuffer();

  const photo = JSON.parse((await send('/photo', 'photo', png)).text);
  assert.match(photo.url, /^\/uploads\/[\w-]+\.webp$/);
  const receipt = JSON.parse((await send('/receipt', 'receipt', png)).text);
  assert.match(receipt.url, /^\/uploads\/private\/receipt-[A-Za-z0-9-]+\.webp$/);

  const stored = path.join(privateDir, receipt.url.slice(PRIVATE_PREFIX.length));
  assert.ok(fs.existsSync(stored));
  fs.unlinkSync(stored);
  fs.unlinkSync(path.join(privateDir, '../uploads', path.basename(photo.url)));

  assert.equal((await send('/photo', 'photo', Buffer.from('<script>'))).status, 400);
});
