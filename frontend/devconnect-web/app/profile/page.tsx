'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import ProfileCard from '../../components/ProfileCard';
import PostCard from '../../components/PostCard';
import ProtectedRoute from '../../components/ProtectedRoute';
import { api, getApiErrorMessage, Post, Profile } from '../../lib/api';

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState({ bio: '', skills: '', github: '', avatarUrl: '' });
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const [profileData, allPosts] = await Promise.all([api.profiles.me(), api.posts.list()]);
      setProfile(profileData);
      setForm({
        bio: profileData.bio || '',
        skills: profileData.skills.join(', '),
        github: profileData.github || '',
        avatarUrl: profileData.avatarUrl || ''
      });
      setPosts(allPosts);
    } catch (e) {
      setError(getApiErrorMessage(e));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const myPosts = useMemo(() => posts.filter((post) => post.userId === profile?.userId), [posts, profile?.userId]);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (!profile) return;

    try {
      const updated = await api.profiles.save({
        bio: form.bio,
        skills: form.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
        github: form.github,
        avatarUrl: form.avatarUrl
      });
      setProfile(updated);
      setEditing(false);
      setError('');
    } catch (e) {
      setError(getApiErrorMessage(e));
    }
  };

  return (
    <ProtectedRoute>
      <section className="space-y-4">
        {error && <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>}
        {profile && <ProfileCard profile={profile} />}

        <div className="flex gap-2">
          <button onClick={() => setEditing((prev) => !prev)} className="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:border-cyan-300 hover:text-cyan-300">
            {editing ? 'Close Editor' : 'Edit Profile'}
          </button>
          {profile && (
            <Link href={`/profile/${profile.userId}`} className="rounded-lg border border-slate-700 px-3 py-2 text-sm hover:border-cyan-300 hover:text-cyan-300">
              Public Profile
            </Link>
          )}
        </div>

        {editing && (
          <form onSubmit={save} className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-4">
            <textarea value={form.bio} onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))} className="min-h-24 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" placeholder="Bio" />
            <input value={form.skills} onChange={(e) => setForm((prev) => ({ ...prev, skills: e.target.value }))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" placeholder="Skills (comma separated)" />
            <input value={form.github} onChange={(e) => setForm((prev) => ({ ...prev, github: e.target.value }))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" placeholder="GitHub URL" />
            <input value={form.avatarUrl} onChange={(e) => setForm((prev) => ({ ...prev, avatarUrl: e.target.value }))} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2" placeholder="Avatar URL" />
            <button className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400">Save</button>
          </form>
        )}

        <section className="space-y-3">
          <h3 className="text-lg font-semibold">Your posts</h3>
          {myPosts.length ? myPosts.map((post) => <PostCard key={post._id} post={post} />) : <p className="text-sm text-slate-500">You have not posted yet.</p>}
        </section>
      </section>
    </ProtectedRoute>
  );
}
