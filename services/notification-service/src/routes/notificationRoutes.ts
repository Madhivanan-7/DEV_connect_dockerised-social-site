import { Router } from 'express';
import { getNotifications, getUnreadNotifications, markAsRead } from '../controllers/notificationController';
import { protect } from '../middleware/auth';

const router = Router();

router.get('/', protect, getNotifications);
router.get('/unread', protect, getUnreadNotifications);
router.patch('/:id/read', protect, markAsRead);

export default router;
