import React from "react";

type Props = {
  isDark: boolean;
  t: any;
  roadmap: {
    name: string;
    icon: string;
    req: number;
  }[];
  progress: {
    current_badge: string;
  };
};

const Badge = (props: Props) => {
  return (
    <div className="mb-8">
      <h3
        className="text-[13px] uppercase tracking-widest font-medium mb-4"
        style={{ color: props.t.muted }}
      >
        Badge Roadmap
      </h3>
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {props.roadmap.map((badge, i) => {
          const isActive = badge.name === props.progress.current_badge;
          const isPast =
            badge.req <
            (props.roadmap.find((b) => b.name === props.progress.current_badge)
              ?.req ?? 0);

          return (
            <div key={badge.name} className="flex items-center gap-2">
              <div
                className="flex flex-col items-center gap-1.5 px-3 py-2 rounded-xl transition-all"
                style={{
                  background: isActive ? props.t.card : "transparent",
                  border: isActive
                    ? `1px solid ${props.t.borderHover}`
                    : "1px solid transparent",
                }}
              >
                <span
                  className={`text-2xl ${!isActive && !isPast ? "grayscale opacity-40" : ""}`}
                >
                  {badge.icon}
                </span>
                <span
                  className="text-[11px] font-medium"
                  style={{
                    color: isActive
                      ? props.t.text
                      : isPast
                        ? props.t.muted
                        : props.isDark
                          ? "#404040"
                          : "#c0c0c0",
                  }}
                >
                  {badge.name}
                </span>
              </div>
              {i < props.roadmap.length - 1 && (
                <div
                  className="w-6 h-px"
                  style={{
                    background:
                      isPast || isActive
                        ? props.t.borderHover
                        : props.t.surface,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Badge;
