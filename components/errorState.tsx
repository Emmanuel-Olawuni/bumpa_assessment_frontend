import { themes } from "@/lib/themes";
export function ErrorState({
  message,
  isDark,
  t,
  setIsDark,
}: {
  message: string;
  isDark: boolean;
  t: typeof themes.dark;
  setIsDark: (v: boolean) => void;
}) {
  return (
    <div
      className="min-h-screen flex items-center justify-center transition-colors duration-300"
      style={{ background: t.bg, color: t.text }}
    >
      <div className="text-center">
        <div className="text-4xl mb-4">⚠️</div>
        <h2 className="text-lg font-semibold mb-2">
          Failed to load achievements
        </h2>
        <p className="text-[13px] mb-4" style={{ color: t.muted }}>
          {message}
        </p>
        <p className="text-[12px] mb-4" style={{ color: t.subtle }}>
          Make sure your Laravel backend is running at{" "}
          {process.env.NEXT_PUBLIC_API_URL}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-lg text-black text-[13px] font-medium hover:opacity-90 transition-colors cursor-pointer"
          style={{ background: t.green }}
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
