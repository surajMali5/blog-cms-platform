import { Router } from 'express';
import {
  getPostComments, addComment, getAllComments, toggleApproval, deleteComment,
} from '../controllers/commentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = Router();
router.get('/', protect, admin, getAllComments);
router.get('/post/:postId', getPostComments);
router.post('/post/:postId', protect, addComment);
router.put('/:id/approve', protect, admin, toggleApproval);
router.delete('/:id', protect, deleteComment);

export default router;
