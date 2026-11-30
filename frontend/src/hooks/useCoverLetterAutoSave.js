import { useDebouncedSave } from './useDebouncedSave';

// Mirrors backend/src/routes/coverLetterRoutes.js's PUT allowlist exactly —
// the same fields used here to detect "did anything change" are what
// actually get sent, so metadata the server adds back (updatedAt, __v)
// never causes a spurious re-save loop.
const SAVE_FIELDS = [
  'title', 'templateSlug', 'theme', 'personal', 'recipientName', 'recipientTitle',
  'companyName', 'companyAddress', 'date', 'salutation', 'body', 'closing', 'resume',
];

export const buildCoverLetterSavePayload = (letter) =>
  SAVE_FIELDS.reduce((acc, key) => {
    acc[key] = letter[key];
    return acc;
  }, {});

// `save` (CoverLetterPage.jsx) owns the request and its saving/error state;
// this only decides when to call it.
export const useCoverLetterAutoSave = (letter, save, delay = 2000) => {
  useDebouncedSave(
    letter?._id ? JSON.stringify(buildCoverLetterSavePayload(letter)) : null,
    save,
    delay
  );
};
