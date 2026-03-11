'use client';

import { useEffect, useState } from 'react';
import NotificationItem from '../../components/NotificationItem';
import ProtectedRoute from '../../components/ProtectedRoute';
import { api, getApiErrorMessage, Notification } from '../../lib/api';

export default function NotificationsPage() {
  const [items, setItems] = useState<Notification[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const data = await api.notifications.list();
      setItems(data);
    } catch (e) {
      setError(getApiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleMarkRead = async (id: string) => {
    try {
      await api.notifications.markRead(id);
      setItems((prev) => prev.map((item) => (item._id === id ? { ...item, read: true } : item)));
    } catch (e) {
      setError(getApiErrorMessage(e));
    }
  };

  return (
    <ProtectedRoute>
      <section className="space-y-3">
        <h1 className="text-2xl font-semibold">Notifications</h1>
        {error && <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}
        {loading ? (
          <p className="text-sm text-slate-400">Loading notifications...</p>
        ) : items.length ? (
          items.map((item) => <NotificationItem key={item._id} item={item} onMarkRead={handleMarkRead} />)
        ) : (
          <p className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center text-slate-400">No notifications yet.</p>
        )}
      </section>
    </ProtectedRoute>
  );
}
