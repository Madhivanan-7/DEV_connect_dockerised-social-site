import { Router } from 'express';
import { getMessageHistory } from '../controllers/chatController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/history/:peerId', protect, getMessageHistory);

export default router;
