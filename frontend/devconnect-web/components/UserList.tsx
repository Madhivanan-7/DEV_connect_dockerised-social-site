interface UserListProps {
  users: string[];
  activeUser: string | null;
  onSelect: (id: string) => void;
}

export default function UserList({ users, activeUser, onSelect }: UserListProps) {
  return (
    <aside className="w-full rounded-xl border border-slate-800 bg-slate-900 p-3 md:w-64">
      <h3 className="mb-3 text-sm font-semibold text-slate-300">Developers</h3>
      <div className="space-y-1">
        {users.map((userId) => (
          <button
            key={userId}
            onClick={() => onSelect(userId)}
            className={`w-full rounded-lg px-3 py-2 text-left text-sm ${activeUser === userId ? 'bg-slate-800 text-cyan-300' : 'text-slate-300 hover:bg-slate-800'}`}
          >
            @{userId}
          </button>
        ))}
      </div>
    </aside>
  );
}
