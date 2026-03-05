import { Request, Response } from 'express';
import Message from '../models/Message';

export const getMessageHistory = async (req: Request, res: Response): Promise<void> => {
  const { userId } = req;
  const { peerId } = req.params;

  const messages = await Message.find({
    $or: [
      { senderId: userId, receiverId: peerId },
      { senderId: peerId, receiverId: userId }
    ]
  }).sort({ createdAt: 1 });

  res.json(messages);
};
