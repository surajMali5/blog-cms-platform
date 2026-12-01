import path from 'path';
import { bucket } from '../config/firebase.js';

export const uploadImage = async (file) => {
  if (!bucket) throw new Error('Firebase Storage is not configured. Check server/.env');

  const ext = path.extname(file.originalname) || '.jpg';
  const filePath = `blog-images/${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
  const ref = bucket.file(filePath);

  await ref.save(file.buffer, { metadata: { contentType: file.mimetype }, resumable: false });
  await ref.makePublic();

  return `https://storage.googleapis.com/${bucket.name}/${filePath}`;
};

export const deleteImage = async (url) => {
  if (!bucket || !url) return;
  const prefix = `https://storage.googleapis.com/${bucket.name}/`;
  if (!url.startsWith(prefix)) return;
  try {
    await bucket.file(url.replace(prefix, '')).delete();
  } catch (e) {
    /* ignore missing files */
  }
};
