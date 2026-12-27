export const LoadingSpinner = ({ size = 'md', fullScreen = false, label = 'Loading' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  const spinner = (
    <div
      aria-hidden="true" className={`${sizeClasses[size]} border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin motion-reduce:animate-none`}
    />
  );

  if (fullScreen) {
    return (
      <div role="status" aria-label={label} className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-3">
          {spinner}
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wide uppercase">
            Loading TaskForge AI...
          </p>
        </div>
      </div>
    );
  }

  return <div role="status" aria-label={label} className="flex items-center justify-center p-4">{spinner}</div>;
};

export const SkeletonCard = () => (
  <div aria-hidden="true" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-4 animate-pulse motion-reduce:animate-none">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
        <div className="space-y-1.5">
          <div className="w-20 h-3 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="w-32 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        </div>
      </div>
      <div className="w-16 h-5 bg-slate-200 dark:bg-slate-800 rounded-full" />
    </div>
    <div className="w-full h-8 bg-slate-200 dark:bg-slate-800 rounded-lg" />
    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between">
      <div className="w-24 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
      <div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
    </div>
  </div>
);

export const SkeletonText = ({ lines = 3, className = '' }) => (
  <div aria-hidden="true" className={`space-y-2 animate-pulse motion-reduce:animate-none ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded-md"
        style={{ width: i === lines - 1 && lines > 1 ? '60%' : '100%' }}
      />
    ))}
  </div>
);

export const SkeletonRow = () => (
  <div aria-hidden="true" className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800/80 animate-pulse motion-reduce:animate-none">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800" />
      <div className="space-y-1.5">
        <div className="w-36 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="w-24 h-3 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
    </div>
    <div className="w-20 h-6 bg-slate-200 dark:bg-slate-800 rounded-full" />
  </div>
);

export const SkeletonList = ({ rows = 4 }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, i) => (
      <SkeletonRow key={i} />
    ))}
  </div>
);

export default LoadingSpinner;
