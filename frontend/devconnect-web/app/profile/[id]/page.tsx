'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ProfileCard from '../../../components/ProfileCard';
import PostCard from '../../../components/PostCard';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { api, getApiErrorMessage, Post, Profile } from '../../../lib/api';

export default function PublicProfilePage() {
  const params = useParams<{ id: string }>();
  const userId = params.id;
  const [profile, setProfile] = useState<Profile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [profileData, allPosts] = await Promise.all([api.profiles.byUserId(userId), api.posts.list()]);
        setProfile(profileData);
        setPosts(allPosts.filter((post) => post.userId === userId));
      } catch (e) {
        setError(getApiErrorMessage(e));
      }
    };

    if (userId) load();
  }, [userId]);

  return (
    <ProtectedRoute>
      <section className="space-y-4">
        {error && <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}
        {profile ? <ProfileCard profile={profile} /> : <p className="text-sm text-slate-400">Loading profile...</p>}

        <h3 className="text-lg font-semibold">Posts</h3>
        {posts.length ? posts.map((post) => <PostCard key={post._id} post={post} />) : <p className="text-sm text-slate-500">No posts from this user yet.</p>}
      </section>
    </ProtectedRoute>
  );
}
