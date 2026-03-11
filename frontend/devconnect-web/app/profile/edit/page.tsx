'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function EditProfilePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/profile');
  }, [router]);

  return <p className="text-sm text-slate-400">Redirecting to profile editor...</p>;
}
