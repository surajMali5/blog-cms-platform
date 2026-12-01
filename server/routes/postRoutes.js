import { Router } from 'express';
import {
  getPosts, getManagePosts, getPostBySlug, getPostById, getRelatedPosts,
  createPost, updatePost, deletePost, uploadPostImage, getStats,
} from '../controllers/postController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/', getPosts);
router.get('/manage/all', protect, admin, getManagePosts);
router.get('/stats/overview', protect, admin, getStats);
router.get('/id/:id', protect, admin, getPostById);
router.post('/upload', protect, upload.single('image'), uploadPostImage);
router.post('/', protect, admin, createPost);
router.put('/:id', protect, admin, updatePost);
router.delete('/:id', protect, admin, deletePost);
router.get('/:slug/related', getRelatedPosts);
router.get('/:slug', getPostBySlug);

export default router;
