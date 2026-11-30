// Real routers and real Mongoose documents; only database calls are stubbed.
process.env.JWT_SECRET = 'test-only-secret';

import express from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../src/models/User.js';
import FreePeriod from '../src/models/FreePeriod.js';

mongoose.set('bufferTimeoutMS', 500);

export const id = () => new mongoose.Types.ObjectId();
export const userId = id();

export function signInAs(t, plan = 'premium') {
  t.mock.method(FreePeriod, 'findOne', () => ({ lean: async () => null }));
  t.mock.method(User, 'findById', () => ({
    select: async () =>
      User.hydrate({ _id: userId, name: 'Test', email: 'test@example.test', role: 'user', subscription: { plan } }),
  }));
}

export async function serve(t, router) {
  const app = express();
  app.use(cookieParser(), express.json(), router);
  app.use((err, _req, res, _next) => res.status(500).json({ message: err.message }));
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => server.close());
  const cookie = `token=${jwt.sign({ id: userId }, process.env.JWT_SECRET)}`;
  return async (method, url, body) => {
    const res = await fetch(`http://127.0.0.1:${server.address().port}${url}`, {
      method,
      headers: { cookie, 'content-type': 'application/json' },
      body: body && JSON.stringify(body),
    });
    return { status: res.status, body: await res.json() };
  };
}
