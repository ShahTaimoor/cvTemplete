import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import express from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import sharp from 'sharp';
import { signInAs, userId } from './helpers.js';
import uploadRoutes from '../src/routes/uploadRoutes.js';

test('photo uploads get a random name, fakes are rejected', async (t) => {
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
  fs.unlinkSync(new URL(`..${photo.url}`, import.meta.url));

  assert.equal((await send('/photo', 'photo', Buffer.from('<script>'))).status, 400);
});
