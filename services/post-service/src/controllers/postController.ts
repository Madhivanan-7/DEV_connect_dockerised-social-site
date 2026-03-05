import { Request, Response } from 'express';
import Post from '../models/Post';

export const createPost = async (req: Request, res: Response): Promise<void> => {
  const { content } = req.body;
  if (!content) {
    res.status(400).json({ message: 'content is required' });
    return;
  }
  const post = await Post.create({ userId: req.userId, content });
  res.status(201).json(post);
};

export const getPosts = async (_req: Request, res: Response): Promise<void> => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
};

export const deletePost = async (req: Request, res: Response): Promise<void> => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }
  if (post.userId !== req.userId) {
    res.status(403).json({ message: 'Forbidden' });
    return;
  }
  await post.deleteOne();
  res.json({ message: 'Post deleted' });
};

export const likePost = async (req: Request, res: Response): Promise<void> => {
  const post = await Post.findById(req.params.id);
  if (!post || !req.userId) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }
  if (!post.likes.includes(req.userId)) post.likes.push(req.userId);
  await post.save();
  res.json(post);
};

export const commentPost = async (req: Request, res: Response): Promise<void> => {
  const post = await Post.findById(req.params.id);
  if (!post || !req.userId) {
    res.status(404).json({ message: 'Post not found' });
    return;
  }
  if (!req.body.text) {
    res.status(400).json({ message: 'text is required' });
    return;
  }
  post.comments.push({ userId: req.userId, text: req.body.text, createdAt: new Date() });
  await post.save();
  res.json(post);
};
