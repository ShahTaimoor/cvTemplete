// One-time: moves locally stored thumbnails and receipts out of the public
// uploads/ folder. Safe to re-run. Cloudinary assets are not touched.
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import Resume from '../models/Resume.js';
import CoverLetter from '../models/CoverLetter.js';
import PurchaseRequest from '../models/PurchaseRequest.js';
import { connectDB } from '../config/db.js';
import { privateDir, PRIVATE_PREFIX } from '../utils/privateFiles.js';

const uploadDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../uploads');

const migrate = async (Model, field, prefix) => {
  const docs = await Model.find({ [field]: { $regex: '^/uploads/[^/]+$' } }).select(field);
  let moved = 0;
  for (const doc of docs) {
    const oldName = path.basename(doc[field]);
    const newName = oldName.startsWith(`${prefix}-`) ? oldName : `${prefix}-${oldName}`;
    const from = path.join(uploadDir, oldName);
    const to = path.join(privateDir, newName);
    if (fs.existsSync(from)) fs.renameSync(from, to);
    if (!fs.existsSync(to)) continue;
    await Model.updateOne({ _id: doc._id }, { [field]: `${PRIVATE_PREFIX}${newName}` }, { timestamps: false });
    moved += 1;
  }
  console.log(`${Model.modelName}: moved ${moved} of ${docs.length}`);
};

try {
  await connectDB();
  await migrate(Resume, 'thumbnailUrl', 'thumb');
  await migrate(CoverLetter, 'thumbnailUrl', 'thumb');
  await migrate(PurchaseRequest, 'receiptUrl', 'receipt');
} finally {
  await mongoose.disconnect();
}
