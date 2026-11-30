import jwt from 'jsonwebtoken';

// A short-lived token that lets the headless browser read exactly one
// document of one user. `purpose` keeps the two kinds from being swapped.
const printTokenFor = (purpose, idField, label) => ({
  create: (userId, id) =>
    jwt.sign(
      { userId: String(userId), [idField]: String(id), purpose },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    ),
  verify: (token, id) => {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.purpose !== purpose) {
      throw new Error('Invalid print token');
    }
    if (String(decoded[idField]) !== String(id)) {
      throw new Error(`Print token does not match ${label}`);
    }
    return decoded;
  },
});

const resume = printTokenFor('resume-print', 'resumeId', 'resume');
const coverLetter = printTokenFor('cover-letter-print', 'letterId', 'cover letter');

export const createPrintToken = resume.create;
export const verifyPrintToken = resume.verify;
export const createCoverLetterPrintToken = coverLetter.create;
export const verifyCoverLetterPrintToken = coverLetter.verify;
