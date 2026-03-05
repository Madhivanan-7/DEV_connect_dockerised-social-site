'use client';

import { useQuery } from '@tanstack/react-query';
import PostCard from '../../components/PostCard';
import { api } from '../../lib/api';

export default function FeedPage() {
  const { data } = useQuery({
    queryKey: ['posts'],
    queryFn: async () => (await api.get('http://localhost:5003/api/posts')).data
  });

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Developer Feed</h1>
      {data?.map((post: { _id: string; content: string; userId: string }) => (
        <PostCard key={post._id} content={post.content} userId={post.userId} />
      )) || <p>No posts available.</p>}
    </section>
  );
}
