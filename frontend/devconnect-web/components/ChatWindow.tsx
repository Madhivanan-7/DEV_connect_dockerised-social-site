'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { api, ChatMessage as ChatMessageType, getApiErrorMessage } from '../lib/api';
import ChatMessage from './ChatMessage';
import UserList from './UserList';

const socketUrl = 'http://localhost:5006';

export default function ChatWindow() {
  const [currentUserId, setCurrentUserId] = useState('');
  const [users, setUsers] = useState<string[]>([]);
  const [activePeer, setActivePeer] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const socketRef = useRef<Socket | null>(null);
  const messageBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const me = await api.auth.me();
        setCurrentUserId(me.id);

        const posts = await api.posts.list();
        const ids = Array.from(new Set(posts.map((post) => post.userId).filter((id) => id !== me.id)));
        setUsers(ids);
        if (ids.length) setActivePeer(ids[0]);
      } catch (e) {
        setError(getApiErrorMessage(e));
      }
    };
    bootstrap();
  }, []);

  useEffect(() => {
    if (!currentUserId) return;

    const socket = io(socketUrl, { transports: ['websocket'] });
    socketRef.current = socket;
    socket.on('connect', () => {
      socket.emit('join', currentUserId);
    });

    socket.on('private-message', (payload: ChatMessageType) => {
      if (
        payload.senderId === activePeer ||
        payload.receiverId === activePeer ||
        payload.senderId === currentUserId
      ) {
        setMessages((prev) => [...prev, payload]);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [currentUserId, activePeer]);

  useEffect(() => {
    if (!activePeer) return;

    const fetchHistory = async () => {
      try {
        const history = await api.chat.history(activePeer);
        setMessages(history);
      } catch (e) {
        setError(getApiErrorMessage(e));
      }
    };

    fetchHistory();
  }, [activePeer]);

  useEffect(() => {
    messageBoxRef.current?.scrollTo({ top: messageBoxRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const filteredMessages = useMemo(
    () =>
      messages.filter(
        (msg) =>
          !activePeer ||
          (msg.senderId === currentUserId && msg.receiverId === activePeer) ||
          (msg.senderId === activePeer && msg.receiverId === currentUserId)
      ),
    [activePeer, currentUserId, messages]
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!socketRef.current || !activePeer || !draft.trim()) return;

    socketRef.current.emit('private-message', {
      senderId: currentUserId,
      receiverId: activePeer,
      message: draft.trim()
    });
    setDraft('');
  };

  return (
    <div className="space-y-2">
      {error && <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}
      <div className="flex flex-col gap-3 md:flex-row">
        <UserList users={users} activeUser={activePeer} onSelect={setActivePeer} />
        <div className="flex flex-1 flex-col rounded-xl border border-slate-800 bg-slate-900 p-3">
          <p className="mb-2 text-sm text-slate-400">{activePeer ? `Chatting with @${activePeer}` : 'Select a user to start chatting.'}</p>
          <div ref={messageBoxRef} className="h-96 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950 p-3">
            {filteredMessages.length ? (
              filteredMessages.map((message) => <ChatMessage key={message._id || `${message.senderId}-${message.createdAt}-${message.message}`} message={message} currentUserId={currentUserId} />)
            ) : (
              <p className="text-sm text-slate-500">No messages yet.</p>
            )}
          </div>
          <form onSubmit={submit} className="mt-3 flex gap-2">
            <input
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-cyan-400 focus:ring"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your message"
            />
            <button className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}
