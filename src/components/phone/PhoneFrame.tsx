"use client";

import { ReactNode } from "react";

type PhoneFrameProps = {
  children: ReactNode;
  scale?: number;
  className?: string;
  interactive?: boolean;
};

export function PhoneFrame({
  children,
  scale = 1,
  className = "",
  interactive = true,
}: PhoneFrameProps) {
  const w = 390;
  const h = 844;

  return (
    <div
      className={`relative ${className}`}
      style={{
        width: w * scale,
        height: h * scale,
      }}
    >
      <div
        className="absolute top-0 left-0 phone-bezel rounded-[55px] p-[8px]"
        style={{
          width: w,
          height: h,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {/* Screen */}
        <div
          className="relative w-full h-full rounded-[47px] overflow-hidden bg-[var(--bg-app)]"
          style={{
            pointerEvents: interactive ? "auto" : "none",
          }}
        >
          {/* Dynamic Island */}
          <div className="absolute top-[11px] left-1/2 -translate-x-1/2 z-50 dynamic-island" />

          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 h-[54px] z-40 flex items-end justify-between px-7 pb-1.5 pointer-events-none select-none">
            <span className="text-[15px] font-semibold tracking-tight text-white">
              9:41
            </span>
            <div className="flex items-center gap-1.5">
              <svg width="17" height="12" viewBox="0 0 17 12" fill="none" aria-hidden>
                <rect x="0" y="8" width="3" height="4" rx="0.5" fill="white" />
                <rect x="4.5" y="5" width="3" height="7" rx="0.5" fill="white" />
                <rect x="9" y="2" width="3" height="10" rx="0.5" fill="white" />
                <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="white" />
              </svg>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden>
                <path
                  d="M8 9.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM8 6c1.8 0 3.4.7 4.6 1.9l-1.4 1.4A4.5 4.5 0 008 8a4.5 4.5 0 00-3.2 1.3L3.4 7.9A6.5 6.5 0 018 6zM8 2.5c2.9 0 5.5 1.2 7.4 3.1l-1.4 1.4A8.5 8.5 0 008 4.5a8.5 8.5 0 00-6 2.5L.6 5.6A10.5 10.5 0 018 2.5z"
                  fill="white"
                />
              </svg>
              <svg width="27" height="13" viewBox="0 0 27 13" fill="none" aria-hidden>
                <rect
                  x="0.5"
                  y="0.5"
                  width="22"
                  height="12"
                  rx="3.5"
                  stroke="white"
                  strokeOpacity="0.35"
                />
                <rect x="2" y="2" width="19" height="9" rx="2" fill="white" />
                <path
                  d="M24 4.5v4a2 2 0 001.5-1.9V6.4A2 2 0 0024 4.5z"
                  fill="white"
                  fillOpacity="0.4"
                />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="absolute inset-0 pt-[54px] pb-[34px] overflow-hidden">
            {children}
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[134px] h-[5px] rounded-full bg-white/90 z-50 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
