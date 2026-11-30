import { asyncHandler } from '../utils/asyncHandler.js';
import { exportLimiter } from '../middleware/security.js';
import AnalyticsEvent from '../models/AnalyticsEvent.js';
import { buildDailyTimeline, timelineStartDate } from '../utils/analytics.js';
import { generateAndSaveThumbnail, shouldRegenerateThumbnail } from '../services/thumbnailService.js';

const ANALYTICS_DAYS = 30;

// A copy of the content only: never the owner, identity or public sharing state.
export const documentSnapshot = (doc) => {
  const o = doc.toObject ? doc.toObject() : { ...doc };
  delete o._id;
  delete o.user;
  delete o.createdAt;
  delete o.updatedAt;
  delete o.__v;
  delete o.shareToken;
  o.isPublic = false;
  return o;
};

/**
 * The routes Resume and Cover Letter have in common. Every lookup is scoped
 * to the signed-in user. The router must already apply `protect`.
 */
export function addDocumentRoutes(router, {
  Model,
  VersionModel,
  refField, // field on versions and analytics events: 'resume' | 'coverLetter'
  notFound,
  sharePath,
  generateThumbnail,
  shareGuards = [],
  analyticsGuards = [],
}) {
  const findOwned = (req) => Model.findOne({ _id: req.params.id, user: req.user._id });
  const missing = (res, message = notFound) => res.status(404).json({ message });

  router.post('/:id/duplicate', asyncHandler(async (req, res) => {
    const source = await findOwned(req);
    if (!source) return missing(res);
    const copy = await Model.create({
      ...documentSnapshot(source),
      user: req.user._id,
      title: req.body.title || `${source.title} (Copy)`,
      isPublic: false,
      shareToken: undefined,
    });
    res.status(201).json(copy);
  }));

  router.get('/:id/versions', asyncHandler(async (req, res) => {
    const versions = await VersionModel.find({
      [refField]: req.params.id,
      user: req.user._id,
    }).sort({ createdAt: -1 });
    res.json(versions);
  }));

  router.post('/:id/versions', asyncHandler(async (req, res) => {
    const doc = await findOwned(req);
    if (!doc) return missing(res);
    const version = await VersionModel.create({
      [refField]: doc._id,
      user: req.user._id,
      name: req.body.name || `Version ${new Date().toLocaleString()}`,
      snapshot: documentSnapshot(doc),
    });
    res.status(201).json(version);
  }));

  router.post('/:id/versions/:versionId/restore', asyncHandler(async (req, res) => {
    const version = await VersionModel.findOne({
      _id: req.params.versionId,
      [refField]: req.params.id,
      user: req.user._id,
    });
    if (!version) return missing(res, 'Version not found');
    const doc = await findOwned(req);
    if (!doc) return missing(res);
    Object.assign(doc, version.snapshot);
    await doc.save();
    res.json(doc);
  }));

  router.post('/:id/share', ...shareGuards, asyncHandler(async (req, res) => {
    const doc = await findOwned(req);
    if (!doc) return missing(res);
    doc.isPublic = true;
    await doc.save();
    const base = process.env.CLIENT_URL || 'http://localhost:5173';
    res.json({ shareUrl: `${base}${sharePath}/${doc.shareToken}` });
  }));

  router.get('/:id/analytics', ...analyticsGuards, asyncHandler(async (req, res) => {
    const doc = await findOwned(req).select('_id');
    if (!doc) return missing(res);

    const since = timelineStartDate(ANALYTICS_DAYS);
    const [totalViews, totalDownloads, recentEvents] = await Promise.all([
      AnalyticsEvent.countDocuments({ [refField]: doc._id, type: 'view' }),
      AnalyticsEvent.countDocuments({ [refField]: doc._id, type: 'download' }),
      AnalyticsEvent.find({ [refField]: doc._id, createdAt: { $gte: since } }).select('type createdAt'),
    ]);

    res.json({
      totalViews,
      totalDownloads,
      timeline: buildDailyTimeline(recentEvents, ANALYTICS_DAYS),
    });
  }));

  // Called when the editor is left. Responds at once and renders afterwards;
  // a request inside the cooldown is remembered (thumbnailPending) and
  // fulfilled later by fulfillIfDue.
  router.post('/:id/thumbnail', exportLimiter, asyncHandler(async (req, res) => {
    const doc = await findOwned(req).select('_id thumbnailGeneratedAt thumbnailPending');
    if (!doc) return missing(res);

    if (!shouldRegenerateThumbnail(doc)) {
      if (!doc.thumbnailPending) {
        await Model.findByIdAndUpdate(doc._id, { thumbnailPending: true });
      }
      return res.status(202).json({ status: 'pending' });
    }

    res.status(202).json({ status: 'started' });
    generateAndSaveThumbnail(Model, doc, req.user._id, generateThumbnail).catch((err) =>
      console.error('Thumbnail generation failed:', err)
    );
  }));
}
