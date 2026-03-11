'use client';

import ChatWindow from '../../components/ChatWindow';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function ChatPage() {
  return (
    <ProtectedRoute>
      <section className="space-y-4">
        <h1 className="text-2xl font-semibold">Real-time Chat</h1>
        <ChatWindow />
      </section>
    </ProtectedRoute>
  );
}
