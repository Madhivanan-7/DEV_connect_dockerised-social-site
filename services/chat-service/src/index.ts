import { createServer } from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import Message from './models/Message';
import chatRoutes from './routes/chatRoutes';

dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

const PORT = Number(process.env.PORT) || 5006;
const MONGO_URI = process.env.MONGO_URI_CHAT || 'mongodb://localhost:27017/devconnect-chat';

app.use(cors());
app.use(express.json());
app.get('/health', (_req, res) => res.json({ service: 'chat-service', status: 'ok' }));
app.use('/api/chat', chatRoutes);

io.on('connection', (socket) => {
  socket.on('join', (userId: string) => {
    socket.join(userId);
  });

  socket.on(
    'private-message',
    async (payload: { senderId: string; receiverId: string; message: string }) => {
      const saved = await Message.create(payload);
      io.to(payload.receiverId).emit('private-message', saved);
      io.to(payload.senderId).emit('private-message', saved);
    }
  );
});

mongoose.connect(MONGO_URI).then(() => {
  server.listen(PORT, () => console.log(`Chat service listening on ${PORT}`));
});
