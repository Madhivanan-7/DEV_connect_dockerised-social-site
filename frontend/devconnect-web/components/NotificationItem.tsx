import { Notification } from '../lib/api';

interface NotificationItemProps {
  item: Notification;
  onMarkRead: (id: string) => void;
}

export default function NotificationItem({ item, onMarkRead }: NotificationItemProps) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 shadow-sm">
      <p className="text-slate-100">{item.message}</p>
      <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
        <span>{new Date(item.createdAt).toLocaleString()}</span>
        {!item.read ? (
          <button className="text-cyan-300 hover:underline" onClick={() => onMarkRead(item._id)}>
            Mark as read
          </button>
        ) : (
          <span>Read</span>
        )}
      </div>
    </div>
  );
}
