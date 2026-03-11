'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/feed', label: 'Feed' },
  { href: '/profile', label: 'My Profile' },
  { href: '/notifications', label: 'Notifications' },
  { href: '/chat', label: 'Chat' }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 rounded-xl border border-slate-800 bg-slate-900 p-4 shadow-sm lg:block">
      <p className="mb-4 text-xs uppercase tracking-widest text-slate-500">Workspace</p>
      <div className="space-y-1">
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-lg px-3 py-2 text-sm ${pathname === item.href ? 'bg-slate-800 text-cyan-300' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
