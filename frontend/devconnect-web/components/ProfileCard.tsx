interface ProfileCardProps {
  userId: string;
  bio?: string;
  skills: string[];
}

export default function ProfileCard({ userId, bio, skills }: ProfileCardProps) {
  return (
    <div className="rounded bg-white p-4 shadow">
      <h3 className="text-lg font-semibold">{userId}</h3>
      <p className="my-2 text-slate-600">{bio || 'No bio yet'}</p>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="rounded bg-cyan-100 px-2 py-1 text-xs text-cyan-800">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
