import { Router } from 'express';
import { commentPost, createPost, deletePost, getPosts, likePost } from '../controllers/postController';
import { protect } from '../middleware/auth';

const router = Router();

router.post('/', protect, createPost);
router.get('/', getPosts);
router.delete('/:id', protect, deletePost);
router.post('/:id/like', protect, likePost);
router.post('/:id/comment', protect, commentPost);

export default router;
