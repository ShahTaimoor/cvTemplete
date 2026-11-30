// One-time: moves locally stored thumbnails and receipts out of the public
// uploads/ folder. Safe to re-run. Cloudinary assets are not touched.
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import Resume from '../models/Resume.js';
import CoverLetter from '../models/CoverLetter.js';
import { connectDB } from '../config/db.js';
import { privateDir, PRIVATE_PREFIX } from '../utils/privateFiles.js';

const uploadDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../uploads');

const migrate = async (collection, field, prefix) => {
  const docs = await collection.find({ [field]: { $regex: '^/uploads/[^/]+$' } }).toArray();
  let moved = 0;
  for (const doc of docs) {
    const oldName = path.basename(doc[field]);
    const newName = oldName.startsWith(`${prefix}-`) ? oldName : `${prefix}-${oldName}`;
    const from = path.join(uploadDir, oldName);
    const to = path.join(privateDir, newName);
    if (fs.existsSync(from)) fs.renameSync(from, to);
    if (!fs.existsSync(to)) continue;
    await collection.updateOne({ _id: doc._id }, { $set: { [field]: `${PRIVATE_PREFIX}${newName}` } });
    moved += 1;
  }
  console.log(`${collection.collectionName}: moved ${moved} of ${docs.length}`);
};

try {
  await connectDB();
  await migrate(Resume.collection, 'thumbnailUrl', 'thumb');
  await migrate(CoverLetter.collection, 'thumbnailUrl', 'thumb');
  // Receipts from the removed payment system may still sit in the public folder.
  await migrate(mongoose.connection.collection('purchaserequests'), 'receiptUrl', 'receipt');
} finally {
  await mongoose.disconnect();
}
