import mongoose, { Document, Schema } from 'mongoose';

export interface IFollow extends Document {
  followerId: string;
  followingId: string;
  createdAt: Date;
}

const followSchema = new Schema<IFollow>(
  {
    followerId: { type: String, required: true },
    followingId: { type: String, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

followSchema.index({ followerId: 1, followingId: 1 }, { unique: true });

export default mongoose.model<IFollow>('Follow', followSchema);
