import { Router } from 'express';
import { followUser, getFollowers, getFollowing, unfollowUser } from '../controllers/followController';
import { protect } from '../middleware/auth';

const router = Router();

router.post('/:userId', protect, followUser);
router.delete('/:userId', protect, unfollowUser);
router.get('/:userId/followers', getFollowers);
router.get('/:userId/following', getFollowing);

export default router;
