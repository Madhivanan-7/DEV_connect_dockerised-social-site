'use client';

import { FormEvent, useState } from 'react';
import { api } from '../../../lib/api';

export default function EditProfilePage() {
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [status, setStatus] = useState('');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    await api.post('http://localhost:5002/api/profile', {
      bio,
      skills: skills.split(',').map((item) => item.trim())
    });
    setStatus('Profile saved');
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl space-y-4 rounded bg-white p-6 shadow">
      <h1 className="text-2xl font-semibold">Edit Profile</h1>
      <textarea className="w-full rounded border px-3 py-2" placeholder="Bio" value={bio} onChange={(e) => setBio(e.target.value)} />
      <input className="w-full rounded border px-3 py-2" placeholder="Skills comma-separated" value={skills} onChange={(e) => setSkills(e.target.value)} />
      <button className="rounded bg-cyan-600 px-4 py-2 text-white">Save</button>
      {status && <p className="text-green-600">{status}</p>}
    </form>
  );
}
