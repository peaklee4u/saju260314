interface LoadingSkeletonProps {
  streamText?: string;
}

export default function LoadingSkeleton({ streamText }: LoadingSkeletonProps) {
  return (
    <div className="min-h-screen px-4 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center mb-4">
            <span className="saju-spinner">☯</span>
          </div>
          <h2 className="text-2xl font-bold text-white/80 mb-2">사주를 분석하는 중...</h2>
          <p className="text-white/40 text-sm">AI가 사주팔자를 계산하고 운세를 풀이하고 있습니다</p>

          {/* Stream preview */}
          {streamText && streamText.length > 10 && (
            <div className="mt-4 max-w-md mx-auto p-3 rounded-lg bg-white/5 text-left">
              <p className="text-white/30 text-xs font-mono line-clamp-3">{streamText.slice(0, 120)}...</p>
            </div>
          )}
        </div>

        {/* Skeleton cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="glass-card p-6"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Icon + title skeleton */}
              <div className="flex items-center gap-3 mb-4">
                <div className="skeleton w-10 h-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-4 w-24 rounded" />
                  <div className="skeleton h-3 w-16 rounded" />
                </div>
              </div>
              {/* Stars skeleton */}
              <div className="skeleton h-4 w-28 rounded mb-4" />
              {/* Text skeleton */}
              <div className="space-y-2">
                <div className="skeleton h-3 rounded" />
                <div className="skeleton h-3 rounded w-11/12" />
                <div className="skeleton h-3 rounded w-4/5" />
                <div className="skeleton h-3 rounded w-10/12" />
                <div className="skeleton h-3 rounded w-3/4" />
              </div>
            </div>
          ))}
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-yellow-400/40 animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
