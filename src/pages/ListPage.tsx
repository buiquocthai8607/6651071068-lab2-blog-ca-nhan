import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Pagination } from '../components/Pagination';
import { PostCard } from '../components/PostCard';
import { useBlog } from '../context/useBlog';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Category } from '../types';
import { debounce } from '../utils';

const PAGE_SIZE = 6;

const CATEGORIES: Array<'Tất cả' | Category> = [
  'Tất cả',
  'Frontend',
  'Backend',
  'Thuật toán',
  'Kinh nghiệm học tập',
  'Công cụ & DevOps',
];

export function ListPage() {
  usePageMeta(
    'Nhật Ký Code — Blog Công Nghệ & Lập Trình Sinh Viên',
    'Khám phá các bài viết thực tế về React, TypeScript, thuật toán, backend và kinh nghiệm học tập dành cho sinh viên IT.'
  );

  const { posts } = useBlog();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<'Tất cả' | Category>('Tất cả');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  const updateDebouncedQuery = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedQuery(value);
      }, 250),
    []
  );

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    updateDebouncedQuery(value);
    if (searchParams.get('page') !== '1') {
      setSearchParams({ page: '1' });
    }
  };

  const handleCategoryChange = (category: 'Tất cả' | Category) => {
    setSelectedCategory(category);
    setSearchParams({ page: '1' });
  };

  const filteredPosts = useMemo(() => {
    const query = debouncedQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'Tất cả' || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [posts, selectedCategory, debouncedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const rawPage = Number(searchParams.get('page') ?? '1');
  const currentPage =
    Number.isFinite(rawPage) && rawPage >= 1
      ? Math.min(Math.floor(rawPage), totalPages)
      : 1;

  useEffect(() => {
    const paramPage = searchParams.get('page');
    if (paramPage && Number(paramPage) !== currentPage) {
      setSearchParams({ page: String(currentPage) }, { replace: true });
    }
  }, [currentPage, searchParams, setSearchParams]);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredPosts.slice(start, start + PAGE_SIZE);
  }, [filteredPosts, currentPage]);

  const handlePageChange = (page: number) => {
    setSearchParams({ page: String(page) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSelectedCategory('Tất cả');
    setSearchInput('');
    setDebouncedQuery('');
    setSearchParams({ page: '1' });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero Section */}
      <section className="mb-10 rounded-3xl border border-brand-100 bg-gradient-to-br from-white via-brand-50/50 to-slate-50 p-6 shadow-sm sm:p-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-900">
            Blog cá nhân • MSSV 6651071068
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Ghi chép hành trình học lập trình &amp; thiết kế web hiện đại
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
            Chia sẻ kiến thức React, TypeScript, thuật toán và những bài học thực tế từ đồ
            án sinh viên — ngắn gọn, dễ hiểu và áp dụng được ngay.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/new"
              className="inline-flex items-center justify-center rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-800"
            >
              Viết bài mới
            </Link>
            <Link
              to="/stats"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              Xem thống kê blog
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section aria-label="Tìm kiếm và lọc bài viết" className="mb-8 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo chuyên mục">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-brand-700 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-brand-50 hover:text-brand-800'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <label htmlFor="search-posts" className="sr-only">
              Tìm kiếm bài viết
            </label>
            <input
              id="search-posts"
              type="search"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Tìm theo tiêu đề hoặc tag..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-4 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
        </div>

        <p className="text-sm text-slate-600">
          Hiển thị <span className="font-semibold text-slate-900">{paginatedPosts.length}</span>{' '}
          trên tổng số{' '}
          <span className="font-semibold text-slate-900">{filteredPosts.length}</span> bài viết
          {totalPages > 1 ? ` (Trang ${currentPage}/${totalPages})` : ''}.
        </p>
      </section>

      {/* Post Grid or Empty State */}
      {paginatedPosts.length > 0 ? (
        <section aria-label="Danh sách bài viết">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </section>
      ) : (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="font-heading text-lg font-bold text-slate-900">
            Không tìm thấy bài viết phù hợp
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Thử đổi từ khóa tìm kiếm hoặc chọn lại chuyên mục khác nhé.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 inline-flex items-center rounded-xl bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Xem tất cả bài viết
          </button>
        </section>
      )}
    </div>
  );
}
