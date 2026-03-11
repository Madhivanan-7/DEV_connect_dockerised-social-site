import { ChatMessage as ChatMessageType } from '../lib/api';

interface ChatMessageProps {
  message: ChatMessageType;
  currentUserId: string;
}

export default function ChatMessage({ message, currentUserId }: ChatMessageProps) {
  const mine = message.senderId === currentUserId;

  return (
    <div className={`mb-2 flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm ${mine ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-100'}`}>
        <p>{message.message}</p>
      </div>
    </div>
  );
}
