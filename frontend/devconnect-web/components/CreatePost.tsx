'use client';

import { FormEvent, useState } from 'react';

interface CreatePostProps {
  onCreate: (content: string) => Promise<void>;
}

export default function CreatePost({ onCreate }: CreatePostProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!content.trim()) {
      setError('Post content cannot be empty.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await onCreate(content.trim());
      setContent('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-100">Create Post</h2>
      <textarea
        className="min-h-28 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-cyan-400 focus:ring"
        placeholder="Share something with the developer community..."
        value={content}
        onChange={(event) => setContent(event.target.value)}
      />
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button
        disabled={loading}
        className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        {loading ? 'Posting...' : 'Submit Post'}
      </button>
    </form>
  );
}
