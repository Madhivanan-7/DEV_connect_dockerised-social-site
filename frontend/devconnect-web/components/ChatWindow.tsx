'use client';

import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5006');

export default function ChatWindow() {
  const [messages, setMessages] = useState<string[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    socket.on('private-message', (payload: { message: string }) => {
      setMessages((prev) => [...prev, payload.message]);
    });

    return () => {
      socket.off('private-message');
    };
  }, []);

  return (
    <div className="space-y-3 rounded bg-white p-4 shadow">
      <div className="h-64 overflow-y-auto rounded border p-2">
        {messages.map((item, idx) => (
          <p key={`${item}-${idx}`} className="mb-1 text-sm">
            {item}
          </p>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="flex-1 rounded border px-3 py-2"
          placeholder="Type a message"
        />
        <button
          className="rounded bg-cyan-600 px-4 py-2 text-white"
          onClick={() => {
            if (!message) return;
            socket.emit('private-message', {
              senderId: 'demo-user-1',
              receiverId: 'demo-user-2',
              message
            });
            setMessage('');
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
