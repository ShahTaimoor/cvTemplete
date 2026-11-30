import test from 'node:test';
import assert from 'node:assert/strict';
import { id, userId, signInAs, serve } from './helpers.js';
import Resume from '../src/models/Resume.js';
import CoverLetter from '../src/models/CoverLetter.js';
import Template from '../src/models/Template.js';
import resumeRoutes from '../src/routes/resumeRoutes.js';
import coverLetterRoutes from '../src/routes/coverLetterRoutes.js';

const stubSave = (t, Model) => t.mock.method(Model.prototype, 'save', async function save() { return this; });
const resumeDoc = (extra) => Resume.hydrate({ _id: id(), user: userId, title: 'CV', templateSlug: 'classic-blue', isPublic: false, ...extra });

test('PUT /:id cannot publish a resume', async (t) => {
  signInAs(t);
  const doc = resumeDoc();
  t.mock.method(Resume, 'findOne', async () => doc);
  stubSave(t, Resume);
  const call = await serve(t, resumeRoutes);
  const res = await call('PUT', `/${doc._id}`, { isPublic: true, title: 'New' });
  assert.equal(res.status, 200);
  assert.equal(res.body.isPublic, false);
  assert.equal(res.body.title, 'New');
});

test('PUT /:id can still switch sharing off', async (t) => {
  signInAs(t);
  const doc = resumeDoc({ isPublic: true });
  t.mock.method(Resume, 'findOne', async () => doc);
  stubSave(t, Resume);
  const call = await serve(t, resumeRoutes);
  const res = await call('PUT', `/${doc._id}`, { isPublic: false });
  assert.equal(res.body.isPublic, false);
});

const stubResumes = (t, owned) =>
  t.mock.method(Resume, 'findOne', async (q) =>
    String(q.user) === String(userId) && String(q._id) === String(owned._id) ? owned : null);

test("a cover letter cannot be linked to someone else's resume", async (t) => {
  signInAs(t);
  const mine = resumeDoc();
  const letter = CoverLetter.hydrate({ _id: id(), user: userId, title: 'L' });
  stubResumes(t, mine);
  t.mock.method(CoverLetter, 'findOne', async () => letter);
  t.mock.method(CoverLetter, 'create', async (data) => new CoverLetter(data));
  stubSave(t, CoverLetter);
  const call = await serve(t, coverLetterRoutes);
  const foreign = String(id());

  assert.equal((await call('POST', '/', { resumeId: foreign })).body.resume, null);
  assert.equal((await call('PUT', `/${letter._id}`, { resume: foreign })).body.resume, null);
  assert.equal((await call('PUT', `/${letter._id}`, { resume: String(mine._id) })).body.resume, String(mine._id));
  assert.equal((await call('POST', '/', { resumeId: String(mine._id) })).body.resume, String(mine._id));
});

for (const [name, Model, router, path] of [
  ['resume', Resume, resumeRoutes, '/share/'],
  ['cover letter', CoverLetter, coverLetterRoutes, '/share/cover-letter/'],
]) {
  test(`shared routes work for ${name}`, async (t) => {
    signInAs(t);
    const doc = Model.hydrate({ _id: id(), user: userId, title: 'Doc', shareToken: 'abc', isPublic: false });
    // A query that can be awaited directly or narrowed with .select()
    t.mock.method(Model, 'findOne', (q) => {
      const found = String(q.user) === String(userId) && String(q._id) === String(doc._id) ? doc : null;
      return { select: async () => found, then: (ok, no) => Promise.resolve(found).then(ok, no) };
    });
    let created;
    t.mock.method(Model, 'create', async (data) => (created = data));
    stubSave(t, Model);
    const call = await serve(t, router);

    assert.equal((await call('POST', `/${doc._id}/duplicate`, {})).status, 201);
    assert.equal(created.title, 'Doc (Copy)');
    assert.equal(created.isPublic, false);
    assert.equal(created.shareToken, undefined);
    const shared = await call('POST', `/${doc._id}/share`, {});
    assert.ok(shared.body.shareUrl.endsWith(`${path}abc`));
    assert.equal(doc.isPublic, true);
    assert.equal((await call('POST', `/${id()}/share`, {})).status, 404);
    assert.equal((await call('POST', `/${id()}/duplicate`, {})).status, 404);
  });
}

test('a signed-in user can use any template, colour and contact field', async (t) => {
  signInAs(t);
  const doc = resumeDoc();
  const template = Template.hydrate({ _id: id(), slug: 'any-template' });
  t.mock.method(Resume, 'findOne', async () => doc);
  t.mock.method(Template, 'findOne', async () => template);
  stubSave(t, Resume);
  const call = await serve(t, resumeRoutes);
  const res = await call('PUT', `/${doc._id}`, {
    templateSlug: 'any-template',
    theme: { primaryColor: '#123456' },
    personal: { email: 'a@example.test', phone: '123' },
  });
  assert.equal(res.status, 200);
  assert.equal(res.body.templateSlug, 'any-template');
  assert.equal(res.body.theme.primaryColor, '#123456');
  assert.equal(res.body.personal.email, 'a@example.test');
  assert.equal((await call('POST', `/${doc._id}/ats-check`, {})).status, 200);
});
