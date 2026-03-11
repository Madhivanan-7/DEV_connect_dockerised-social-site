'use client';

import { useEffect, useState } from 'react';
import CreatePost from '../../components/CreatePost';
import PostCard from '../../components/PostCard';
import ProtectedRoute from '../../components/ProtectedRoute';
import { api, getApiErrorMessage, Post } from '../../lib/api';

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadPosts = async () => {
    try {
      const data = await api.posts.list();
      setPosts(data);
    } catch (e) {
      setError(getApiErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <ProtectedRoute>
      <section className="space-y-4">
        <CreatePost
          onCreate={async (content) => {
            await api.posts.create(content);
            await loadPosts();
          }}
        />

        {error && <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}

        {loading ? (
          <p className="text-sm text-slate-400">Loading posts...</p>
        ) : posts.length ? (
          posts.map((post) => <PostCard key={post._id} post={post} />)
        ) : (
          <p className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center text-slate-400">No posts yet. Be the first to post.</p>
        )}
      </section>
    </ProtectedRoute>
  );
}
