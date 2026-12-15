import { Link } from 'react-router-dom';
import brandMark from '../assets/brand-mark.svg';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={brandMark}
                alt="Biểu tượng Nhật Ký Code"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg"
              />
              <span className="font-heading text-base font-bold text-slate-900">
                Nhật Ký Code
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Không gian chia sẻ kiến thức lập trình web, thuật toán và kinh nghiệm học tập
              thực tế dành cho sinh viên công nghệ thông tin.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-900">
              Khám phá
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-slate-600 transition-colors hover:text-brand-700"
                >
                  Danh sách bài viết
                </Link>
              </li>
              <li>
                <Link
                  to="/stats"
                  className="text-slate-600 transition-colors hover:text-brand-700"
                >
                  Thống kê nội dung
                </Link>
              </li>
              <li>
                <Link
                  to="/new"
                  className="text-slate-600 transition-colors hover:text-brand-700"
                >
                  Viết bài mới
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-900">
              Thông tin học phần
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Bài thực hành Thiết kế Web — Sinh viên thực hiện: MSSV{' '}
              <span className="font-semibold text-slate-800">6651071068</span>.
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              Xây dựng bằng React 18, TypeScript, Tailwind CSS &amp; Recharts.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Nhật Ký Code. Bảo lưu mọi quyền.</p>
          <p>Thiết kế tối giản, đạt chuẩn WCAG AA.</p>
        </div>
      </div>
    </footer>
  );
}
