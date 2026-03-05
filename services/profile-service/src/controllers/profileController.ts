import { Request, Response } from 'express';
import Profile from '../models/Profile';

export const upsertProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const profile = await Profile.findOneAndUpdate(
      { userId: req.userId },
      { ...req.body, userId: req.userId },
      { new: true, upsert: true }
    );
    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Failed to save profile', error: (error as Error).message });
  }
};

export const getMyProfile = async (req: Request, res: Response): Promise<void> => {
  const profile = await Profile.findOne({ userId: req.userId });
  if (!profile) {
    res.status(404).json({ message: 'Profile not found' });
    return;
  }
  res.json(profile);
};

export const getProfileByUserId = async (req: Request, res: Response): Promise<void> => {
  const profile = await Profile.findOne({ userId: req.params.userId });
  if (!profile) {
    res.status(404).json({ message: 'Profile not found' });
    return;
  }
  res.json(profile);
};
