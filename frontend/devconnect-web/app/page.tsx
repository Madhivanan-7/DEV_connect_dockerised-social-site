import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-sm">
      <h1 className="text-4xl font-bold text-cyan-300">Build your developer network.</h1>
      <p className="mt-3 max-w-2xl text-slate-300">
        DevConnect combines a social feed, profile portfolio, notifications, and real-time chat for developers.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/register" className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-400">Get Started</Link>
        <Link href="/login" className="rounded-lg border border-slate-700 px-4 py-2 text-slate-200 hover:border-cyan-300 hover:text-cyan-300">Login</Link>
      </div>
    </section>
  );
}
