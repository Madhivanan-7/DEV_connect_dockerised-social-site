import { Request, Response } from 'express';
import Follow from '../models/Follow';

export const followUser = async (req: Request, res: Response): Promise<void> => {
  const followerId = req.userId;
  const followingId = req.params.userId;
  if (!followerId || followerId === followingId) {
    res.status(400).json({ message: 'Invalid follow request' });
    return;
  }
  const follow = await Follow.findOneAndUpdate(
    { followerId, followingId },
    { followerId, followingId },
    { new: true, upsert: true }
  );
  res.status(201).json(follow);
};

export const unfollowUser = async (req: Request, res: Response): Promise<void> => {
  await Follow.findOneAndDelete({ followerId: req.userId, followingId: req.params.userId });
  res.json({ message: 'Unfollowed successfully' });
};

export const getFollowers = async (req: Request, res: Response): Promise<void> => {
  const followers = await Follow.find({ followingId: req.params.userId });
  res.json(followers);
};

export const getFollowing = async (req: Request, res: Response): Promise<void> => {
  const following = await Follow.find({ followerId: req.params.userId });
  res.json(following);
};
