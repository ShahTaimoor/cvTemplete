import express from 'express';
import CoverLetter from '../models/CoverLetter.js';
import CoverLetterVersion from '../models/CoverLetterVersion.js';
import Resume from '../models/Resume.js';
import AnalyticsEvent from '../models/AnalyticsEvent.js';
import { protect } from '../middleware/auth.js';
import { getSampleCoverLetterPayload } from '../utils/sampleResumeData.js';
import { buildCoverLetterDocx } from '../services/docxService.js';
import { generateCoverLetterPdf } from '../services/coverLetterPdfService.js';
import { exportLimiter } from '../middleware/security.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateCoverLetterThumbnail, fulfillIfDue } from '../services/thumbnailService.js';
import { requirePlan } from '../middleware/requirePlan.js';
import { addDocumentRoutes } from './documentRoutes.js';

const router = express.Router();
router.use(protect);

// Content-Disposition is a raw HTTP header, so its value has to be plain
// ASCII — Node's http module throws ERR_INVALID_CHAR on anything outside
// that range (e.g. the default sample title's em dash, "Cover Letter —
// Software Engineer", crashed the PDF route entirely before this existed).
// Strips whatever doesn't fit rather than percent/RFC-5987-encoding it,
// since a slightly simplified filename is a fine trade for never 500ing.
const safeAttachmentFilename = (title, fallback = 'cover-letter') =>
  (title || '')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/\s+/g, '-')
    .replace(/^-+|-+$/g, '') || fallback;

// Only a resume the signed-in user owns may be linked to a letter.
const findOwnResume = (req, id) => (id ? Resume.findOne({ _id: id, user: req.user._id }) : null);

const requirePremium = requirePlan(['premium'], 'Cover letters require Premium plan');

router.use(requirePremium);

router.get('/', asyncHandler(async (req, res) => {
  const letters = await CoverLetter.find({ user: req.user._id })
    .sort({ updatedAt: -1 })
    .populate({ path: 'resume', select: 'title', match: { user: req.user._id } });
  res.json(letters);

  // Opportunistic fulfillment of any deferred regenerations whose cooldown
  // has since passed — mirrors resumeRoutes.js's GET / exactly.
  letters.forEach((c) => fulfillIfDue(CoverLetter, c, req.user._id, generateCoverLetterThumbnail));
}));

router.post('/', asyncHandler(async (req, res) => {
  const sample = getSampleCoverLetterPayload();
  let personal = sample.personal || {};
  let theme;
  let templateSlug = 'classic-blue';

  const resume = await findOwnResume(req, req.body.resumeId);
  if (resume) {
    personal = {
      fullName: resume.personal?.fullName || '',
      email: resume.personal?.email || '',
      phone: resume.personal?.phone || '',
      location: resume.personal?.location || '',
    };
    theme = resume.theme;
    templateSlug = resume.templateSlug;
  }

  const letter = await CoverLetter.create({
    user: req.user._id,
    resume: resume?._id || null,
    title: req.body.title || sample.title,
    templateSlug,
    theme,
    personal,
    recipientName: sample.recipientName,
    recipientTitle: sample.recipientTitle,
    companyName: sample.companyName,
    companyAddress: sample.companyAddress,
    date: sample.date,
    salutation: sample.salutation,
    body: req.body.withSample !== false ? sample.body : '',
    closing: sample.closing,
  });
  res.status(201).json(letter);
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const letter = await CoverLetter.findOne({ _id: req.params.id, user: req.user._id });
  if (!letter) return res.status(404).json({ message: 'Not found' });
  res.json(letter);

  // Also exactly the request CoverLettersPage.jsx's watchThumbnail polls
  // repeatedly while waiting — mirrors resumeRoutes.js's GET /:id exactly.
  fulfillIfDue(CoverLetter, letter, req.user._id, generateCoverLetterThumbnail);
}));

router.put('/:id', asyncHandler(async (req, res) => {
  const letter = await CoverLetter.findOne({ _id: req.params.id, user: req.user._id });
  if (!letter) return res.status(404).json({ message: 'Not found' });
  const fields = [
    'title', 'templateSlug', 'theme', 'personal', 'recipientName', 'recipientTitle',
    'companyName', 'companyAddress', 'date', 'salutation', 'body', 'closing',
  ];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) letter[f] = req.body[f];
  });
  // An id that isn't the user's own (or no longer exists) is dropped rather
  // than rejected, so autosave keeps working for the rest of the letter.
  if (req.body.resume !== undefined) {
    letter.resume = (await findOwnResume(req, req.body.resume))?._id || null;
  }
  await letter.save();
  res.json(letter);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  await CoverLetter.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  await CoverLetterVersion.deleteMany({ coverLetter: req.params.id });
  res.json({ message: 'Deleted' });
}));

router.post('/:id/docx', exportLimiter, asyncHandler(async (req, res) => {
  const letter = await CoverLetter.findOne({ _id: req.params.id, user: req.user._id });
  if (!letter) return res.status(404).json({ message: 'Not found' });
  const buffer = await buildCoverLetterDocx(letter);
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  res.setHeader('Content-Disposition', `attachment; filename="cover-letter.docx"`);
  res.send(buffer);

  // Fire-and-forget, mirroring resumeRoutes.js's docx/pdf routes exactly.
  AnalyticsEvent.create({ coverLetter: letter._id, type: 'download', format: 'docx' }).catch((err) =>
    console.error('Analytics download tracking failed:', err)
  );
}));

router.post('/:id/pdf', exportLimiter, asyncHandler(async (req, res) => {
  const letter = await CoverLetter.findOne({ _id: req.params.id, user: req.user._id }).select('_id title');
  if (!letter) return res.status(404).json({ message: 'Not found' });
  const buffer = await generateCoverLetterPdf(letter._id, req.user._id);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${safeAttachmentFilename(letter.title)}.pdf"`);
  res.send(buffer);

  AnalyticsEvent.create({ coverLetter: letter._id, type: 'download', format: 'pdf' }).catch((err) =>
    console.error('Analytics download tracking failed:', err)
  );
}));

// requirePremium above already gates share and analytics for this router.
addDocumentRoutes(router, {
  Model: CoverLetter,
  VersionModel: CoverLetterVersion,
  refField: 'coverLetter',
  notFound: 'Not found',
  sharePath: '/share/cover-letter',
  generateThumbnail: generateCoverLetterThumbnail,
});

export default router;
