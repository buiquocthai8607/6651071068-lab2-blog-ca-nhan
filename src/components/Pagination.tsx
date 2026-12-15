interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label="Phân trang danh sách bài viết"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span aria-hidden="true">←</span>
        <span>Trước</span>
      </button>

      <div className="flex flex-wrap items-center gap-1.5">
        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-label={`Trang ${page}`}
              aria-current={isCurrent ? 'page' : undefined}
              className={`min-w-[2.5rem] rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isCurrent
                  ? 'bg-brand-700 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-brand-50 hover:text-brand-800'
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span>Sau</span>
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}
