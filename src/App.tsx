import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { BlogProvider } from './context/BlogContext';
import { DetailPage } from './pages/DetailPage';
import { ListPage } from './pages/ListPage';
import { NewPostPage } from './pages/NewPostPage';
import { NotFoundPage } from './pages/NotFoundPage';

const StatsPage = lazy(() => import('./pages/StatsPage'));

function StatsLoadingFallback() {
  return (
    <div
      role="status"
      aria-label="Đang tải trang thống kê"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
    >
      <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-3 h-4 w-80 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="h-28 animate-pulse rounded-2xl bg-slate-200" />
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="h-80 animate-pulse rounded-2xl bg-slate-200" />
        <div className="h-80 animate-pulse rounded-2xl bg-slate-200" />
      </div>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <BlogProvider>
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
          <Header />
          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<ListPage />} />
              <Route path="/item/:id" element={<DetailPage />} />
              <Route
                path="/stats"
                element={
                  <Suspense fallback={<StatsLoadingFallback />}>
                    <StatsPage />
                  </Suspense>
                }
              />
              <Route path="/new" element={<NewPostPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <Toast />
        </div>
      </BlogProvider>
    </BrowserRouter>
  );
}

export default App;
