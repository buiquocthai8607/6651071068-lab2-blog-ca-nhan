import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PostCard } from '../components/PostCard';
import { useBlog } from '../context/useBlog';
import { usePageMeta } from '../hooks/usePageMeta';

function formatFullVietnameseDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('vi-VN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const { posts, toggleLike, likedIds } = useBlog();

  const post = useMemo(() => posts.find((item) => item.id === id), [posts, id]);

  usePageMeta(
    post ? `${post.title} — Nhật Ký Code` : 'Không tìm thấy bài viết — Nhật Ký Code',
    post ? post.excerpt : 'Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.'
  );

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    const sameCategory = posts.filter(
      (item) => item.id !== post.id && item.category === post.category
    );
    if (sameCategory.length >= 3) return sameCategory.slice(0, 3);
    const others = posts.filter(
      (item) => item.id !== post.id && item.category !== post.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [posts, post]);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">
            Không tìm thấy nội dung
          </p>
          <h1 className="mt-2 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Bài viết này không tồn tại
          </h1>
          <p className="mt-3 text-slate-600">
            Có thể đường dẫn đã thay đổi hoặc bài viết chưa được xuất bản.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            <span aria-hidden="true">←</span>
            <span>Quay lại danh sách bài viết</span>
          </Link>
        </div>
      </div>
    );
  }

  const isLiked = likedIds.includes(post.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50 hover:text-brand-800"
        >
          <span aria-hidden="true">←</span>
          <span>Quay lại trang chủ</span>
        </Link>
      </div>

      <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <img
            src={post.coverImage}
            alt={post.coverAlt}
            width={800}
            height={450}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-700 px-3 py-1 text-xs font-semibold text-white">
              {post.category}
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800"
              >
                #{tag}
              </span>
            ))}
          </div>

          <h1 className="mt-4 font-heading text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-4 text-sm text-slate-600">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-heading text-sm font-bold text-brand-800"
              >
                {post.author.charAt(0).toUpperCase()}
              </span>
              <div>
                <p className="font-semibold text-slate-900">{post.author}</p>
                <p className="text-xs text-slate-500">
                  <time dateTime={post.date}>{formatFullVietnameseDate(post.date)}</time> •{' '}
                  {post.readingTime} phút đọc
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-slate-500">
                {post.views.toLocaleString('vi-VN')} lượt xem
              </span>
              <button
                type="button"
                onClick={() => toggleLike(post.id)}
                aria-pressed={isLiked}
                aria-label={isLiked ? 'Bỏ thích bài viết' : 'Thích bài viết'}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  isLiked
                    ? 'border-brand-700 bg-brand-700 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-brand-50 hover:text-brand-800'
                }`}
              >
                <span aria-hidden="true">{isLiked ? '♥' : '♡'}</span>
                <span>{post.likes}</span>
              </button>
            </div>
          </div>

          <div className="prose-reading mx-auto mt-8 space-y-5 text-base text-slate-800 sm:text-[17px]">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section aria-label="Bài viết liên quan" className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-slate-900 sm:text-2xl">
              Bài viết liên quan
            </h2>
            <Link
              to="/"
              className="text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              Xem tất cả →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <PostCard key={related.id} post={related} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
