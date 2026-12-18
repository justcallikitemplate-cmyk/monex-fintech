"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { m } from "motion/react";
import { PhoneFrame } from "@/components/phone/PhoneFrame";
import { MonexApp } from "@/components/MonexApp";
import type { TabId, CardState } from "@/context/MonexContext";

type FrameConfig = {
  tab: TabId;
  cardState?: CardState;
  balance?: number;
  label: string;
};

const FRAMES: FrameConfig[] = [
  { tab: "settings", label: "Settings" },
  { tab: "analytics", label: "Analytics" },
  { tab: "home", cardState: "collapsed", label: "Home · Collapsed" },
  { tab: "home", cardState: "front", label: "Home · Front" },
  { tab: "home", cardState: "back", label: "Home · Back" },
  { tab: "send", label: "Send Money" },
  { tab: "crypto", label: "Crypto" },
];

export default function ShowcasePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="min-h-screen bg-[var(--bg-board)] relative overflow-x-hidden">
      {/* Ambient lights */}
      <div
        className="pointer-events-none absolute top-[-15%] left-[-8%] w-[700px] h-[700px] rounded-full opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #C6F51F 0%, transparent 65%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-[-10%] right-[-5%] w-[550px] h-[550px] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, #C6F51F 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-[4vw] py-10 lg:py-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-10 lg:mb-14">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, #C6F51F, #00C2C9, #C6F51F)",
                }}
              />
              <div className="absolute inset-[3px] rounded-full bg-[var(--bg-board)]" />
              <span className="relative text-white font-bold text-lg">E</span>
            </div>
            <div className="h-9 px-4 rounded-full border border-[rgba(198,245,31,0.5)] flex items-center">
              <span className="text-white text-sm font-medium">Screens</span>
            </div>
          </div>

          <div className="max-w-[340px]">
            <h1 className="text-[clamp(28px,3.2vw,52px)] font-bold leading-[1.08] tracking-tight mb-3">
              Designed for
              <br />
              the Future
            </h1>
            <p className="text-[clamp(13px,1.05vw,17px)] text-[var(--text-2)] leading-relaxed">
              Monex isn’t just a bank—it’s a financial companion built for the
              digital age. Whether you’re saving, investing, or spending, Monex
              makes money work for you.
            </p>
          </div>
        </div>

        {/* Desktop 3-column layout */}
        {mounted && (
          <div className="hidden lg:grid grid-cols-3 gap-[1.5vw] items-start justify-items-center">
            {/* Left: Settings, Analytics */}
            <div className="flex flex-col gap-8 mt-[18%]">
              <Frame scale={0.68} config={FRAMES[0]} />
              <Frame scale={0.68} config={FRAMES[1]} />
            </div>

            {/* Center: 3 Home states */}
            <div className="flex flex-col gap-6">
              <Frame scale={0.74} config={FRAMES[2]} />
              <Frame scale={0.74} config={FRAMES[3]} />
              <Frame scale={0.74} config={FRAMES[4]} />
            </div>

            {/* Right: Send Money, Crypto */}
            <div className="flex flex-col gap-8 mt-[18%]">
              <Frame scale={0.68} config={FRAMES[5]} />
              <Frame scale={0.68} config={FRAMES[6]} />
            </div>
          </div>
        )}

        {/* Tablet / smaller desktop: horizontal scroll */}
        {mounted && (
          <div className="hidden md:flex lg:hidden gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory">
            {FRAMES.map((f, i) => (
              <div key={i} className="snap-center shrink-0">
                <Frame scale={0.7} config={f} />
              </div>
            ))}
          </div>
        )}

        {/* Mobile */}
        <div className="md:hidden flex flex-col items-center gap-6 mt-4">
          <p className="text-[var(--text-2)] text-center text-sm max-w-xs">
            Explore the full interactive experience.
          </p>
          <Link
            href="/app"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-[var(--lime)] text-[var(--bg-app)] font-semibold text-base"
          >
            Open app
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex justify-center mt-14">
          <Link
            href="/app"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-[var(--lime)] text-[var(--bg-app)] font-semibold text-base hover:brightness-110 transition"
          >
            Open app
          </Link>
        </div>
      </div>
    </main>
  );
}

function Frame({
  scale,
  config,
}: {
  scale: number;
  config: FrameConfig;
}) {
  return (
    <div className="relative">
      <PhoneFrame scale={scale} interactive={false}>
        <MonexApp
          initialTab={config.tab}
          initialCardState={config.cardState}
          hideNav={config.tab === "send"}
        />
      </PhoneFrame>
    </div>
  );
}
