import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import notificationRoutes from './routes/notificationRoutes';

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT) || 5005;
const MONGO_URI = process.env.MONGO_URI_NOTIFICATION || 'mongodb://localhost:27017/devconnect-notifications';

app.use(cors());
app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'notification-service', status: 'ok' }));
app.use('/api/notifications', notificationRoutes);

mongoose.connect(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`Notification service listening on ${PORT}`));
});
