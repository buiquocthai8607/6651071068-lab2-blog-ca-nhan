import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useBlog } from '../context/useBlog';
import { usePageMeta } from '../hooks/usePageMeta';

const EMERALD_PALETTE = [
  '#064e3b',
  '#047857',
  '#059669',
  '#10b981',
  '#34d399',
];

export default function StatsPage() {
  usePageMeta(
    'Thống kê blog — Nhật Ký Code',
    'Biểu đồ thống kê số bài viết theo tag, lượt xem theo tháng và tỉ lệ chuyên mục trên Nhật Ký Code.'
  );

  const { posts } = useBlog();

  const summary = useMemo(() => {
    const totalPosts = posts.length;
    const totalViews = posts.reduce((acc, p) => acc + p.views, 0);
    const totalLikes = posts.reduce((acc, p) => acc + p.likes, 0);
    const avgReadingTime =
      totalPosts > 0
        ? (posts.reduce((acc, p) => acc + p.readingTime, 0) / totalPosts).toFixed(1)
        : '0';
    return { totalPosts, totalViews, totalLikes, avgReadingTime };
  }, [posts]);

  const tagData = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, 'Số bài viết': count }))
      .sort((a, b) => b['Số bài viết'] - a['Số bài viết'])
      .slice(0, 8);
  }, [posts]);

  const monthlyViewsData = useMemo(() => {
    const months = new Map<string, { views: number; posts: number }>();
    for (const post of posts) {
      const date = new Date(post.date);
      if (Number.isNaN(date.getTime())) continue;
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const existing = months.get(key) ?? { views: 0, posts: 0 };
      months.set(key, {
        views: existing.views + post.views,
        posts: existing.posts + 1,
      });
    }
    return Array.from(months.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, data]) => {
        const [year, m] = month.split('-');
        return {
          month: `${m}/${year}`,
          'Lượt xem': data.views,
        };
      });
  }, [posts]);

  const categoryData = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, value]) => ({
      name,
      value,
    }));
  }, [posts]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8">
        <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-900">
          Phân tích dữ liệu
        </span>
        <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Thống kê hoạt động blog
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Tổng hợp số lượng bài viết theo chủ đề, xu hướng lượt xem theo tháng và phân bổ
          thẻ nổi bật trong toàn bộ blog.
        </p>
      </div>

      {/* KPI Cards */}
      <section
        aria-label="Chỉ số tổng quan"
        className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Tổng bài viết
          </p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-brand-800">
            {summary.totalPosts}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Tổng lượt xem
          </p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-brand-800">
            {summary.totalViews.toLocaleString('vi-VN')}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Tổng lượt thích
          </p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-brand-800">
            {summary.totalLikes.toLocaleString('vi-VN')}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Thời gian đọc TB
          </p>
          <p className="mt-2 font-heading text-3xl font-extrabold text-brand-800">
            {summary.avgReadingTime} phút
          </p>
        </div>
      </section>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Bar Chart: Số bài theo Tag */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Số bài viết theo Tag phổ biến
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Top 8 thẻ chủ đề xuất hiện nhiều nhất trong các bài viết.
          </p>
          <div className="mt-5 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={tagData}
                margin={{ top: 10, right: 16, left: -10, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#334155', fontSize: 12 }}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={55}
                />
                <YAxis allowDecimals={false} tick={{ fill: '#334155', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    borderColor: '#cbd5e1',
                    color: '#0f172a',
                  }}
                />
                <Legend verticalAlign="top" height={32} />
                <Bar
                  dataKey="Số bài viết"
                  fill="#047857"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Pie Chart: Tỉ lệ bài theo chuyên mục */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Tỉ lệ bài viết theo chuyên mục
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Phân bổ nội dung giữa các mảng kiến thức trên blog.
          </p>
          <div className="mt-5 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  outerRadius={95}
                  innerRadius={48}
                  paddingAngle={3}
                  label={({ name, percent }) =>
                    `${name} (${Math.round((percent ?? 0) * 100)}%)`
                  }
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={EMERALD_PALETTE[index % EMERALD_PALETTE.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [`${value} bài`, 'Số lượng']}
                  contentStyle={{
                    borderRadius: '12px',
                    borderColor: '#cbd5e1',
                    color: '#0f172a',
                  }}
                />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Line Chart: Lượt xem theo tháng */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Lượt xem tích lũy theo tháng xuất bản
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Biến động tổng lượt đọc của các bài viết qua từng tháng trong năm 2026.
          </p>
          <div className="mt-5 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={monthlyViewsData}
                margin={{ top: 10, right: 24, left: 0, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fill: '#334155', fontSize: 12 }} />
                <YAxis tick={{ fill: '#334155', fontSize: 12 }} />
                <Tooltip
                  formatter={(value: number) => [
                    `${value.toLocaleString('vi-VN')} lượt`,
                    'Lượt xem',
                  ]}
                  contentStyle={{
                    borderRadius: '12px',
                    borderColor: '#cbd5e1',
                    color: '#0f172a',
                  }}
                />
                <Legend verticalAlign="top" height={32} />
                <Line
                  type="monotone"
                  dataKey="Lượt xem"
                  stroke="#047857"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#064e3b', strokeWidth: 2, stroke: '#ffffff' }}
                  activeDot={{ r: 7, fill: '#059669' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
