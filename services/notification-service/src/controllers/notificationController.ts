import { Request, Response } from 'express';
import Notification from '../models/Notification';

export const getNotifications = async (req: Request, res: Response): Promise<void> => {
  const notifications = await Notification.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json(notifications);
};

export const getUnreadNotifications = async (req: Request, res: Response): Promise<void> => {
  const notifications = await Notification.find({ userId: req.userId, read: false }).sort({ createdAt: -1 });
  res.json(notifications);
};

export const markAsRead = async (req: Request, res: Response): Promise<void> => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { read: true },
    { new: true }
  );
  if (!notification) {
    res.status(404).json({ message: 'Notification not found' });
    return;
  }
  res.json(notification);
};
