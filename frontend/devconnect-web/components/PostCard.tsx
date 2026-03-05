interface PostCardProps {
  content: string;
  userId: string;
}

export default function PostCard({ content, userId }: PostCardProps) {
  return (
    <div className="rounded bg-white p-4 shadow">
      <p className="mb-2 text-sm text-slate-500">{userId}</p>
      <p>{content}</p>
    </div>
  );
}
