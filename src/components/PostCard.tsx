import { Link } from 'react-router-dom';
import type { Post } from '../types';
import { truncateText } from '../utils';

interface PostCardProps {
  post: Post;
}

function formatVietnameseDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      <Link
        to={`/item/${post.id}`}
        className="relative block aspect-[16/9] overflow-hidden bg-slate-100"
      >
        <img
          src={post.coverImage}
          alt={post.coverAlt}
          loading="lazy"
          width={800}
          height={450}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-brand-800/95 px-3 py-1 text-xs font-semibold text-white shadow-sm">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-800"
            >
              #{tag}
            </span>
          ))}
        </div>

        <h2 className="font-heading text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-brand-700">
          <Link to={`/item/${post.id}`} className="focus:outline-none">
            {post.title}
          </Link>
        </h2>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {truncateText(post.excerpt, 130)}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 font-heading text-xs font-bold text-brand-800"
            >
              {post.author.charAt(0).toUpperCase()}
            </span>
            <span className="font-medium text-slate-800">{post.author}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <time dateTime={post.date}>{formatVietnameseDate(post.date)}</time>
            <span aria-hidden="true">•</span>
            <span>{post.readingTime} phút đọc</span>
          </div>
        </div>
      </div>
    </article>
  );
}
