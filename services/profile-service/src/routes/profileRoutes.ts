import { Router } from 'express';
import { getMyProfile, getProfileByUserId, upsertProfile } from '../controllers/profileController';
import { protect } from '../middleware/auth';

const router = Router();

router.post('/', protect, upsertProfile);
router.get('/me', protect, getMyProfile);
router.get('/:userId', getProfileByUserId);

export default router;
