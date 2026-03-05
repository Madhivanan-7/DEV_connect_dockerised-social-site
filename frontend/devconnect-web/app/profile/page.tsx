'use client';

import { useQuery } from '@tanstack/react-query';
import ProfileCard from '../../components/ProfileCard';
import { api } from '../../lib/api';

export default function ProfilePage() {
  const { data } = useQuery({
    queryKey: ['my-profile'],
    queryFn: async () => (await api.get('http://localhost:5002/api/profile/me')).data
  });

  if (!data) return <p>Loading profile...</p>;

  return <ProfileCard userId={data.userId} bio={data.bio} skills={data.skills || []} />;
}
