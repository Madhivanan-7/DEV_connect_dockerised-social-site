'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const authPages = ['/login', '/register'];

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const plain = authPages.includes(pathname);

  if (plain) {
    return (
      <>
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl gap-6 px-4 py-6">
        <Sidebar />
        <section className="min-w-0 flex-1">{children}</section>
        <aside className="hidden w-72 rounded-xl border border-slate-800 bg-slate-900 p-4 lg:block">
          <h3 className="mb-2 text-sm font-semibold text-slate-300">Suggestions</h3>
          <p className="text-sm text-slate-500">Find developers by posting and engaging in chat.</p>
        </aside>
      </main>
    </>
  );
}
