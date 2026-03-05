import './globals.css';
import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import QueryProvider from '../lib/query-provider';

export const metadata: Metadata = {
  title: 'DevConnect',
  description: 'Microservices-based developer social network'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          <Navbar />
          <main className="mx-auto max-w-5xl p-4">{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}
