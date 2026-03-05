'use client';

import { FormEvent, useState } from 'react';
import { api } from '../../lib/api';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const response = await api.post('http://localhost:5001/api/auth/register', { username, email, password });
    localStorage.setItem('token', response.data.token);
    setStatus('Registered successfully');
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-4 rounded bg-white p-6 shadow">
      <h1 className="text-2xl font-semibold">Register</h1>
      <input className="w-full rounded border px-3 py-2" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input className="w-full rounded border px-3 py-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input className="w-full rounded border px-3 py-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="w-full rounded bg-cyan-600 py-2 text-white">Register</button>
      {status && <p className="text-green-600">{status}</p>}
    </form>
  );
}
