import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import profileRoutes from './routes/profileRoutes';

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT) || 5002;
const MONGO_URI = process.env.MONGO_URI_PROFILE || 'mongodb://localhost:27017/devconnect-profile';

app.use(cors());
app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'profile-service', status: 'ok' }));
app.use('/api/profile', profileRoutes);

mongoose.connect(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`Profile service listening on ${PORT}`));
});
