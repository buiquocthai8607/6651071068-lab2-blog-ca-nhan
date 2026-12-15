import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import brandMark from '../assets/brand-mark.svg';

const NAV_ITEMS = [
  { to: '/', label: 'Bài viết', end: true },
  { to: '/stats', label: 'Thống kê', end: false },
  { to: '/new', label: 'Viết bài mới', end: false },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Bỏ qua đến nội dung chính
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={brandMark}
            alt="Biểu tượng Nhật Ký Code"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg shadow-sm"
          />
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold tracking-tight text-slate-900">
              Nhật Ký Code
            </span>
            <span className="hidden text-xs font-medium text-slate-600 sm:block">
              Blog công nghệ &amp; lập trình sinh viên
            </span>
          </div>
        </Link>

        {/* Desktop & Tablet Navigation (>= 640px) */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1.5 sm:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                item.to === '/new'
                  ? `ml-2 inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand-800 text-white shadow-sm'
                        : 'bg-brand-700 text-white shadow-sm hover:bg-brand-800'
                    }`
                  : `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-50 font-semibold text-brand-800'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Hamburger Button (< 640px) */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 transition-colors hover:bg-slate-100 sm:hidden"
          aria-label={menuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Điều hướng di động"
          className="border-t border-slate-200 bg-white px-4 py-3 sm:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-50 font-semibold text-brand-800'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
