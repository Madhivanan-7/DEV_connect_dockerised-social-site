'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';

export default function NotificationsPage() {
  const { data } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => (await api.get('http://localhost:5005/api/notifications')).data
  });

  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold">Notifications</h1>
      {data?.map((item: { _id: string; message: string; read: boolean }) => (
        <div key={item._id} className="rounded bg-white p-4 shadow">
          <p>{item.message}</p>
          <p className="text-xs text-slate-500">{item.read ? 'Read' : 'Unread'}</p>
        </div>
      )) || <p>No notifications.</p>}
    </section>
  );
}
