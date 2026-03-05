import mongoose, { Document, Schema } from 'mongoose';

interface IComment {
  userId: string;
  text: string;
  createdAt: Date;
}

export interface IPost extends Document {
  userId: string;
  content: string;
  likes: string[];
  comments: IComment[];
  createdAt: Date;
}

const postSchema = new Schema<IPost>(
  {
    userId: { type: String, required: true },
    content: { type: String, required: true },
    likes: { type: [String], default: [] },
    comments: [
      {
        userId: { type: String, required: true },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now }
      }
    ]
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export default mongoose.model<IPost>('Post', postSchema);
