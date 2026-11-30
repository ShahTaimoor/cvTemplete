import express from 'express';
import Template from '../models/Template.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.get('/', asyncHandler(async (_req, res) => {
  res.json(await Template.find().sort({ sortOrder: 1 }));
}));

router.get('/:slug', asyncHandler(async (req, res) => {
  const template = await Template.findOne({ slug: req.params.slug });
  if (!template) {
    return res.status(404).json({ message: 'Template not found' });
  }
  res.json(template);
}));

export default router;
