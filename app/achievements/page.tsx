"use client";

import { useState, useEffect } from "react";
import { themes } from "@/lib/themes";
import Badge from "@/components/badge";
import { getUserAchievements } from "@/lib/function";
import { LoadingSkeleton } from "@/components/skeleton";
import { ErrorState } from "@/components/errorState";

export default function AchievementsPage() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(true);

  const t = isDark ? themes.dark : themes.light;

  useEffect(() => {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const saved = localStorage.getItem("bumpa-theme");
    if (saved) {
      setIsDark(saved === "dark");
    } else {
      setIsDark(prefersDark);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("bumpa-theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await getUserAchievements({ UserID: 1 });
        setData(result);
      } catch (err: any) {
        setError(err.message || "An unknown error occurred");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <LoadingSkeleton isDark={isDark} />;
  if (error)
    return (
      <ErrorState message={error} isDark={isDark} t={t} setIsDark={setIsDark} />
    );
  if (!data) return null;

  const { data: progress, user } = data;
  const progressPercent =
    progress.total_achievements > 0
      ? Math.round(
          (progress.total_unlocked / progress.total_achievements) * 100,
        )
      : 0;

  const badgeProgress = progress.next_badge_details
    ? Math.round(
        ((progress.next_badge_details.required_achievements! -
          progress.remaining_to_unlock_next_badge) /
          progress.next_badge_details.required_achievements!) *
          100,
      )
    : 100;

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ background: t.bg, color: t.text }}
    >
      <header
        className="border-b transition-colors duration-300"
        style={{ borderColor: t.border }}
      >
        <div className="max-w-5xl mx-auto px-5 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#00c37b] flex items-center justify-center font-bold text-black text-sm">
              B
            </div>
            <span className="text-[15px] font-semibold tracking-tight">
              Bumpa Loyalty
            </span>
          </div>
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer"
              style={{ background: t.card, border: `1px solid ${t.border}` }}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
            <span
              className="text-[13px] hidden sm:inline"
              style={{ color: t.muted }}
            >
              {user.email}
            </span>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
              style={{ background: t.border }}
            >
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-5 py-8">
        <div>
          <p className="text-[13px] mb-1" style={{ color: t.muted }}>
            Welcome back,
          </p>
          <h1 className="text-3xl font-light tracking-tight leading-tight mb-8">
            {user.name}
          </h1>
        </div>
        <div
          className="rounded-2xl p-6 mb-6 transition-colors duration-300"
          style={{
            background: t.card,
            border: `1px solid ${t.border}`,
            boxShadow: `0 0 24px ${t.greenGlow}`,
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0"
              style={{
                background: `${progress.current_badge_details?.color || "#6366f1"}${isDark ? "18" : "15"}`,
                border: `1px solid ${progress.current_badge_details?.color || "#6366f1"}${isDark ? "33" : "30"}`,
              }}
            >
              {progress.current_badge_details?.icon || "🛡️"}
            </div>
            <div className="flex-1 min-w-0">
              <span
                className="text-[11px] uppercase tracking-widest font-medium"
                style={{ color: t.muted }}
              >
                Current Badge
              </span>
              <h2 className="text-xl font-semibold tracking-tight mb-2">
                {progress.current_badge}{" "}
                <span
                  className="font-normal text-base"
                  style={{ color: t.muted }}
                >
                  Member
                </span>
              </h2>
              <div className="flex items-center gap-3">
                <div
                  className="flex-1 h-2 rounded-full overflow-hidden max-w-xs"
                  style={{ background: t.border }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${badgeProgress}%`,
                      background: `linear-gradient(90deg, ${progress.current_badge_details?.color || "#6366f1"}, ${progress.next_badge_details?.color || "#00c37b"})`,
                    }}
                  />
                </div>
                <span
                  className="text-[12px] whitespace-nowrap"
                  style={{ color: t.muted }}
                >
                  {progress.remaining_to_unlock_next_badge > 0
                    ? `${progress.remaining_to_unlock_next_badge} more to ${progress.next_badge}`
                    : "Max level!"}
                </span>
              </div>
            </div>
            <div className="text-right hidden sm:block">
              <div
                className="text-[40px] font-bold tracking-tighter"
                style={{ color: t.green }}
              >
                {progress.total_unlocked}
                <span
                  className="text-[18px] font-normal"
                  style={{ color: t.muted }}
                >
                  /{progress.total_achievements}
                </span>
              </div>
              <span
                className="text-[11px] uppercase tracking-wider"
                style={{ color: t.muted }}
              >
                Achievements
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {[
            {
              label: "Unlocked",
              value: progress.total_unlocked,
              color: t.green,
            },
            {
              label: "Remaining",
              value: progress.total_achievements - progress.total_unlocked,
              color: t.muted,
            },
            { label: "Progress", value: `${progressPercent}%`, color: t.green },
            {
              label: "Next Badge",
              value: progress.next_badge_details
                ? `${progress.next_badge_details.icon} ${progress.next_badge}`
                : "—",
              color: progress.next_badge_details?.color || t.muted,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-4 transition-colors duration-300"
              style={{ background: t.card, border: `1px solid ${t.border}` }}
            >
              <span
                className="text-[11px] uppercase tracking-widest font-medium"
                style={{ color: t.muted }}
              >
                {stat.label}
              </span>
              <div
                className="text-xl font-semibold mt-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>
        <div className="mb-8">
          <h3
            className="text-[13px] uppercase tracking-widest font-medium mb-4"
            style={{ color: t.muted }}
          >
            Unlocked Achievements
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {progress.unlocked_achievements_details.map((achievement) => (
              <div
                key={achievement.name}
                className="group rounded-xl p-4 flex items-start gap-4 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: t.card,
                  border: `1px solid ${t.border}`,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = t.borderHover)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = t.border)
                }
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{
                    background: t.greenDim,
                    border: `1px solid ${t.greenBorder}`,
                  }}
                >
                  {achievement.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-[14px] font-medium mb-0.5">
                    {achievement.name}
                  </h4>
                  <p
                    className="text-[12px] leading-relaxed"
                    style={{ color: t.muted }}
                  >
                    {achievement.description}
                  </p>
                  <span
                    className="text-[11px] mt-1 inline-block"
                    style={{ color: t.subtle }}
                  >
                    {new Date(achievement.unlocked_at).toLocaleDateString(
                      "en-NG",
                      { day: "numeric", month: "short", year: "numeric" },
                    )}
                  </span>
                </div>
                <div className="ml-auto shrink-0">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="9" fill={t.greenDim} />
                    <path
                      d="M5.5 9.5L7.5 11.5L12.5 6.5"
                      stroke={t.green}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
        {progress.next_available_achievements.length > 0 && (
          <div className="mb-8">
            <h3
              className="text-[13px] uppercase tracking-widest font-medium mb-4"
              style={{ color: t.muted }}
            >
              Up Next
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {progress.next_available_achievements.map((name) => (
                <div
                  key={name}
                  className="rounded-xl p-4 flex items-center gap-3 opacity-70"
                  style={{ border: `1px dashed ${t.border}` }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-base"
                    style={{ background: t.surface }}
                  >
                    🔒
                  </div>
                  <span className="text-[13px]" style={{ color: t.muted }}>
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        <Badge
          isDark={isDark}
          t={t}
          roadmap={BADGE_ROADMAP}
          progress={progress}
        />
        <div
          className="rounded-xl p-5 transition-colors duration-300"
          style={{
            background: `linear-gradient(90deg, ${t.greenBannerFrom}, ${t.greenBannerTo})`,
            border: `1px solid ${t.greenBorder}`,
          }}
        >
          <div className="flex items-start gap-3">
            <span className="text-xl">💰</span>
            <div>
              <h4 className="text-[14px] font-medium mb-1">
                Earn ₦300 Cashback
              </h4>
              <p
                className="text-[12px] leading-relaxed"
                style={{ color: t.muted }}
              >
                Every time you unlock a new badge, you receive ₦300 cashback
                automatically. Keep shopping to level up!
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

const BADGE_ROADMAP = [
  { name: "Beginner", icon: "🌱", req: 0 },
  { name: "Bronze", icon: "🥉", req: 2 },
  { name: "Silver", icon: "🥈", req: 4 },
  { name: "Gold", icon: "🥇", req: 6 },
  { name: "Platinum", icon: "💠", req: 8 },
];

// ── Error State ───────────────────────────────────────────────
