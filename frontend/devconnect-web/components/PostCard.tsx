import { Post } from '../lib/api';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900 p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-sm text-slate-400">
        <span className="font-medium text-slate-200">@{post.userId}</span>
        <span>{new Date(post.createdAt).toLocaleString()}</span>
      </div>
      <p className="whitespace-pre-wrap text-slate-100">{post.content}</p>
    </article>
  );
}
