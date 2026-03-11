import { Profile } from '../lib/api';

interface ProfileCardProps {
  profile: Profile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-4">
        <img
          src={profile.avatarUrl || `https://api.dicebear.com/8.x/identicon/svg?seed=${profile.userId}`}
          alt="avatar"
          className="h-16 w-16 rounded-full border border-slate-700 bg-slate-950"
        />
        <div>
          <h2 className="text-xl font-semibold text-slate-100">@{profile.userId}</h2>
          {profile.github && (
            <a className="text-sm text-cyan-300 hover:underline" href={profile.github} target="_blank" rel="noreferrer">
              {profile.github}
            </a>
          )}
        </div>
      </div>

      <p className="mb-4 text-sm text-slate-300">{profile.bio || 'No bio yet.'}</p>
      <div className="flex flex-wrap gap-2">
        {profile.skills.length ? (
          profile.skills.map((skill) => (
            <span key={skill} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-300">
              {skill}
            </span>
          ))
        ) : (
          <span className="text-sm text-slate-500">No skills added yet.</span>
        )}
      </div>
    </section>
  );
}
