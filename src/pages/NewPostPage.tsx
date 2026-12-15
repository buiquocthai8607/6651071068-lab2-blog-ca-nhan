import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stepper } from '../components/Stepper';
import { useBlog } from '../context/useBlog';
import { usePageMeta } from '../hooks/usePageMeta';
import type { Category, NewPostDraft, Post } from '../types';

const STEP_LABELS = ['Thông tin cơ bản', 'Nội dung & Ảnh bìa', 'Xem lại & Xuất bản'];

const CATEGORIES: Category[] = [
  'Frontend',
  'Backend',
  'Thuật toán',
  'Kinh nghiệm học tập',
  'Công cụ & DevOps',
];

const COVER_PRESETS = [
  { label: 'Code & Terminal', url: '/covers/cover-1.svg' },
  { label: 'API & Workflow', url: '/covers/cover-2.svg' },
  { label: 'Biểu đồ dữ liệu', url: '/covers/cover-3.svg' },
  { label: 'Thiết kế UI', url: '/covers/cover-4.svg' },
  { label: 'TypeScript Card', url: '/covers/cover-5.svg' },
  { label: 'Thuật toán', url: '/covers/cover-6.svg' },
];

type FormErrors = Partial<Record<keyof NewPostDraft, string>>;

function slugifyTitle(title: string): string {
  const normalized = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${normalized || 'bai-viet'}-${Date.now().toString().slice(-4)}`;
}

function isValidImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function NewPostPage() {
  usePageMeta(
    'Viết bài mới — Nhật Ký Code',
    'Tạo và xuất bản bài viết mới lên blog Nhật Ký Code với quy trình 3 bước rõ ràng.'
  );

  const navigate = useNavigate();
  const { addPost, showToast } = useBlog();

  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<NewPostDraft>({
    title: '',
    category: '',
    tagsInput: '',
    contentText: '',
    coverImage: '/covers/cover-1.svg',
    coverAlt: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const updateField = <K extends keyof NewPostDraft>(
    field: K,
    value: NewPostDraft[K]
  ) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const parsedTags = draft.tagsInput
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  const validateStep1 = (): boolean => {
    const nextErrors: FormErrors = {};
    if (draft.title.trim().length < 10) {
      nextErrors.title = 'Tiêu đề cần ít nhất 10 ký tự để người đọc dễ nắm bắt nội dung.';
    }
    if (!draft.category) {
      nextErrors.category = 'Vui lòng chọn một chuyên mục phù hợp cho bài viết.';
    }
    if (parsedTags.length === 0) {
      nextErrors.tagsInput = 'Vui lòng nhập ít nhất 1 thẻ (tag), phân cách bằng dấu phẩy.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: FormErrors = {};
    if (draft.contentText.trim().length < 50) {
      nextErrors.contentText = 'Nội dung bài viết cần tối thiểu 50 ký tự.';
    }
    if (!isValidImageUrl(draft.coverImage)) {
      nextErrors.coverImage =
        'URL ảnh bìa không hợp lệ (hỗ trợ đường dẫn nội bộ /covers/... hoặc https://...).';
    }
    if (draft.coverAlt.trim().length < 5) {
      nextErrors.coverAlt =
        'Vui lòng nhập mô tả ảnh (alt) tối thiểu 5 ký tự để đảm bảo trợ năng.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (step === 2 && validateStep2()) {
      setStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateStep1() || !validateStep2()) return;

    const paragraphs = draft.contentText
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const wordCount = draft.contentText.trim().split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 180));
    const firstParagraph = paragraphs[0] ?? draft.contentText.trim();

    const newPost: Post = {
      id: slugifyTitle(draft.title),
      title: draft.title.trim(),
      excerpt:
        firstParagraph.length > 150
          ? `${firstParagraph.slice(0, 150)}...`
          : firstParagraph,
      content: paragraphs.length > 0 ? paragraphs : [draft.contentText.trim()],
      author: 'Nguyễn Minh Thái',
      date: new Date().toISOString(),
      category: draft.category as Category,
      tags: parsedTags.slice(0, 5),
      views: 1,
      likes: 0,
      readingTime,
      coverImage: draft.coverImage.trim(),
      coverAlt: draft.coverAlt.trim(),
    };

    addPost(newPost);
    showToast('Đã xuất bản bài viết mới thành công!');
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8">
        <span className="inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-900">
          Sáng tác nội dung
        </span>
        <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Viết bài mới
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Hoàn thành 3 bước bên dưới để xuất bản bài viết lên trang chủ và lưu trữ trên trình
          duyệt.
        </p>
      </div>

      <Stepper steps={STEP_LABELS} currentStep={step} />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label
                htmlFor="post-title"
                className="block text-sm font-semibold text-slate-900"
              >
                Tiêu đề bài viết <span className="text-red-600">*</span>
              </label>
              <input
                id="post-title"
                type="text"
                value={draft.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="Ví dụ: Kinh nghiệm tối ưu React 18 cho dự án sinh viên"
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'post-title-error' : undefined}
                className={`mt-2 w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.title
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-300 focus:border-brand-600 focus:ring-brand-500/20'
                }`}
              />
              {errors.title && (
                <p id="post-title-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="post-category"
                className="block text-sm font-semibold text-slate-900"
              >
                Chuyên mục <span className="text-red-600">*</span>
              </label>
              <select
                id="post-category"
                value={draft.category}
                onChange={(e) => updateField('category', e.target.value as Category | '')}
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? 'post-category-error' : undefined}
                className={`mt-2 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.category
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-300 focus:border-brand-600 focus:ring-brand-500/20'
                }`}
              >
                <option value="">-- Chọn chuyên mục --</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p id="post-category-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="post-tags"
                className="block text-sm font-semibold text-slate-900"
              >
                Thẻ (Tags) <span className="text-red-600">*</span>
              </label>
              <input
                id="post-tags"
                type="text"
                value={draft.tagsInput}
                onChange={(e) => updateField('tagsInput', e.target.value)}
                placeholder="Ví dụ: React, TypeScript, Tailwind CSS"
                aria-invalid={Boolean(errors.tagsInput)}
                aria-describedby={errors.tagsInput ? 'post-tags-error' : 'post-tags-hint'}
                className={`mt-2 w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.tagsInput
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-300 focus:border-brand-600 focus:ring-brand-500/20'
                }`}
              />
              <p id="post-tags-hint" className="mt-1.5 text-xs text-slate-500">
                Nhập tối đa 5 thẻ, phân cách nhau bởi dấu phẩy.
              </p>
              {errors.tagsInput && (
                <p id="post-tags-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                  {errors.tagsInput}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label
                htmlFor="post-content"
                className="block text-sm font-semibold text-slate-900"
              >
                Nội dung bài viết <span className="text-red-600">*</span>
              </label>
              <textarea
                id="post-content"
                rows={7}
                value={draft.contentText}
                onChange={(e) => updateField('contentText', e.target.value)}
                placeholder="Viết nội dung chia sẻ của bạn tại đây. Nhấn Enter để tách đoạn văn..."
                aria-invalid={Boolean(errors.contentText)}
                aria-describedby={errors.contentText ? 'post-content-error' : undefined}
                className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm leading-relaxed text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.contentText
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-300 focus:border-brand-600 focus:ring-brand-500/20'
                }`}
              />
              {errors.contentText && (
                <p id="post-content-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.contentText}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="post-cover-url"
                className="block text-sm font-semibold text-slate-900"
              >
                URL ảnh bìa <span className="text-red-600">*</span>
              </label>
              <input
                id="post-cover-url"
                type="text"
                value={draft.coverImage}
                onChange={(e) => updateField('coverImage', e.target.value)}
                placeholder="/covers/cover-1.svg hoặc https://..."
                aria-invalid={Boolean(errors.coverImage)}
                aria-describedby={errors.coverImage ? 'post-cover-error' : undefined}
                className={`mt-2 w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.coverImage
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-300 focus:border-brand-600 focus:ring-brand-500/20'
                }`}
              />
              {errors.coverImage && (
                <p id="post-cover-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.coverImage}
                </p>
              )}

              <div className="mt-3">
                <p className="text-xs font-medium text-slate-600">
                  Hoặc chọn nhanh ảnh bìa minh họa có sẵn:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {COVER_PRESETS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => updateField('coverImage', preset.url)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                        draft.coverImage === preset.url
                          ? 'border-brand-700 bg-brand-50 text-brand-900'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="post-cover-alt"
                className="block text-sm font-semibold text-slate-900"
              >
                Mô tả ảnh bìa (Alt text) <span className="text-red-600">*</span>
              </label>
              <input
                id="post-cover-alt"
                type="text"
                value={draft.coverAlt}
                onChange={(e) => updateField('coverAlt', e.target.value)}
                placeholder="Ví dụ: Minh họa giao diện viết code React trên nền xanh ngọc"
                aria-invalid={Boolean(errors.coverAlt)}
                aria-describedby={errors.coverAlt ? 'post-alt-error' : undefined}
                className={`mt-2 w-full rounded-xl border px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.coverAlt
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-300 focus:border-brand-600 focus:ring-brand-500/20'
                }`}
              />
              {errors.coverAlt && (
                <p id="post-alt-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.coverAlt}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-4 text-sm text-brand-900">
              Hãy kiểm tra lại toàn bộ thông tin bài viết trước khi nhấn{' '}
              <span className="font-semibold">Xuất bản bài viết</span>.
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <img
                src={draft.coverImage}
                alt={draft.coverAlt}
                width={800}
                height={450}
                className="aspect-[16/9] w-full bg-slate-100 object-cover"
              />
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand-700 px-3 py-1 text-xs font-semibold text-white">
                    {draft.category}
                  </span>
                  {parsedTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <h2 className="mt-3 font-heading text-xl font-bold text-slate-900">
                  {draft.title}
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                  {draft.contentText}
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  Mô tả ảnh: {draft.coverAlt}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              ← Quay lại
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-xl bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-800"
            >
              Tiếp tục →
            </button>
          ) : (
            <button
              type="submit"
              className="rounded-xl bg-brand-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-800"
            >
              Xuất bản bài viết
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
