"use client";

import { PhoneFrame } from "@/components/phone/PhoneFrame";
import { MonexApp } from "@/components/MonexApp";

export default function AppPage() {
  return (
    <main className="min-h-[100dvh] bg-[var(--bg-board)] flex items-center justify-center p-0 md:p-6">
      {/* Mobile: full screen */}
      <div className="w-full h-[100dvh] md:hidden">
        <MonexApp />
      </div>
      {/* Desktop: phone frame */}
      <div className="hidden md:block">
        <PhoneFrame scale={1} interactive>
          <MonexApp />
        </PhoneFrame>
      </div>
    </main>
  );
}
