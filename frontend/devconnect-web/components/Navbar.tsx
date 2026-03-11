'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clearToken, isAuthenticated } from '../lib/auth';

const guestLinks = [
  { label: 'Home', href: '/' },
  { label: 'Login', href: '/login' },
  { label: 'Register', href: '/register' }
];

const userLinks = [
  { label: 'Feed', href: '/feed' },
  { label: 'Profile', href: '/profile' },
  { label: 'Notifications', href: '/notifications' },
  { label: 'Chat', href: '/chat' }
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const loggedIn = isAuthenticated();
  const links = loggedIn ? userLinks : guestLinks;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-semibold text-cyan-300">DevConnect</Link>
        <div className="flex items-center gap-5 text-sm text-slate-300">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition hover:text-cyan-300 ${pathname === link.href ? 'text-cyan-300' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          {loggedIn && (
            <button
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300"
              onClick={() => {
                clearToken();
                router.push('/login');
                router.refresh();
              }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
