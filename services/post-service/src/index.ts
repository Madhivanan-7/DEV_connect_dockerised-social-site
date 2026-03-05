import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import postRoutes from './routes/postRoutes';

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT) || 5003;
const MONGO_URI = process.env.MONGO_URI_POST || 'mongodb://localhost:27017/devconnect-post';

app.use(cors());
app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'post-service', status: 'ok' }));
app.use('/api/posts', postRoutes);

mongoose.connect(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`Post service listening on ${PORT}`));
});
