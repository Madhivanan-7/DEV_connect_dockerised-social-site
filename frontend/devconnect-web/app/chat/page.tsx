import ChatWindow from '../../components/ChatWindow';

export default function ChatPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Real-time Chat</h1>
      <ChatWindow />
    </section>
  );
}
