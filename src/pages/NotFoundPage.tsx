import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta(
    '404 — Không tìm thấy trang | Nhật Ký Code',
    'Trang bạn truy cập không tồn tại trên Nhật Ký Code.'
  );

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <p className="font-heading text-5xl font-extrabold text-brand-700">404</p>
        <h1 className="mt-3 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
          Ôi, không tìm thấy trang này!
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Đường dẫn bạn vừa nhập có thể bị sai chính tả hoặc nội dung đã được chuyển sang
          vị trí khác.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Về trang chủ
          </Link>
          <Link
            to="/stats"
            className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            Xem thống kê
          </Link>
        </div>
      </div>
    </div>
  );
}
