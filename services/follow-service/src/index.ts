import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import followRoutes from './routes/followRoutes';

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT) || 5004;
const MONGO_URI = process.env.MONGO_URI_FOLLOW || 'mongodb://localhost:27017/devconnect-follow';

app.use(cors());
app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'follow-service', status: 'ok' }));
app.use('/api/follow', followRoutes);

mongoose.connect(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`Follow service listening on ${PORT}`));
});
