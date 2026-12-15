interface StepperProps {
  steps: string[];
  currentStep: number;
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <nav aria-label="Tiến trình tạo bài viết" className="mb-8">
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;

          return (
            <li
              key={label}
              aria-current={isCurrent ? 'step' : undefined}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
                isCurrent
                  ? 'border-brand-600 bg-brand-50/70'
                  : isCompleted
                    ? 'border-brand-200 bg-white'
                    : 'border-slate-200 bg-slate-50'
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  isCurrent
                    ? 'bg-brand-700 text-white'
                    : isCompleted
                      ? 'bg-brand-100 text-brand-800'
                      : 'bg-slate-200 text-slate-700'
                }`}
              >
                {isCompleted ? '✓' : stepNumber}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">
                  Bước {stepNumber}/{steps.length}
                </p>
                <p
                  className={`truncate text-sm font-semibold ${
                    isCurrent ? 'text-brand-900' : 'text-slate-800'
                  }`}
                >
                  {label}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
