import { useBlog } from '../context/useBlog';

export function Toast() {
  const { toastMessage, clearToast } = useBlog();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-brand-200 bg-brand-900 px-4 py-3 text-sm font-medium text-white shadow-lg"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-700 text-xs font-bold">
        ✓
      </span>
      <p className="flex-1">{toastMessage}</p>
      <button
        type="button"
        onClick={clearToast}
        aria-label="Đóng thông báo"
        className="rounded-md p-1 text-brand-200 transition-colors hover:bg-brand-800 hover:text-white"
      >
        ✕
      </button>
    </div>
  );
}
