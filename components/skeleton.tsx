export function LoadingSkeleton({ isDark }: { isDark: boolean }) {
  const surface = isDark ? "#1a1a1a" : "#e5e5e5";
  const bg = isDark ? "#0a0a0a" : "#f8f8f8";

  return (
    <div className="min-h-screen" style={{ background: bg }}>
      <div className="max-w-5xl mx-auto px-5 py-8">
        <div
          className="h-4 w-24 mb-2 rounded-lg animate-pulse"
          style={{ background: surface }}
        />
        <div
          className="h-10 w-56 mb-8 rounded-lg animate-pulse"
          style={{ background: surface }}
        />
        <div
          className="h-28 w-full mb-6 rounded-2xl animate-pulse"
          style={{ background: surface }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-xl animate-pulse"
              style={{ background: surface }}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-20 rounded-xl animate-pulse"
              style={{ background: surface }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
