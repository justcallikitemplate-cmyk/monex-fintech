"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import {
  ChevronRight,
  User,
  Shield,
  Bell,
  CreditCard,
  HelpCircle,
  LogOut,
  ArrowLeft,
  Star,
  Zap,
} from "lucide-react";
import { outExpo } from "@/lib/motion";

const MENU = [
  { id: "profile", label: "Personal info", Icon: User },
  { id: "security", label: "Security", Icon: Shield },
  { id: "notifications", label: "Notifications", Icon: Bell },
  { id: "cards", label: "Linked cards", Icon: CreditCard },
  { id: "help", label: "Help & support", Icon: HelpCircle },
];

export function SettingsScreen() {
  const [detail, setDetail] = useState<string | null>(null);

  return (
    <div className="relative h-full overflow-hidden">
      <div className="px-5 pt-1 pb-4">
        <header className="mb-6">
          <h1 className="text-[20px] font-bold leading-[26px]">Settings</h1>
        </header>

        {/* Profile card */}
        <div className="flex items-center gap-4 mb-6 p-4 rounded-[24px] bg-[var(--surface-1)] border border-[var(--border)]">
          <div className="relative">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-[var(--bg-app)]"
              style={{
                background:
                  "conic-gradient(from 0deg, #C6F51F, transparent 60%, #C6F51F)",
              }}
            >
              <div className="w-[58px] h-[58px] rounded-full bg-[var(--surface-2)] flex items-center justify-center text-white">
                JD
              </div>
            </div>
          </div>
          <div className="flex-1">
            <p className="text-[16px] font-semibold">Jordan Davis</p>
            <p className="text-[13px] text-[var(--text-2)]">jordan@monex.app</p>
          </div>
          <Star size={18} className="text-[var(--lime)]" fill="var(--lime)" />
        </div>

        {/* Referrals */}
        <div className="mb-5 p-4 rounded-[20px] bg-[var(--surface-1)] border border-[var(--border)] flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--lime)]/15 flex items-center justify-center">
            <Zap size={18} className="text-[var(--lime)]" />
          </div>
          <div className="flex-1">
            <p className="text-[14px] font-semibold">Referrals</p>
            <p className="text-[12px] text-[var(--text-2)]">
              Invite friends, earn $10 each
            </p>
          </div>
          <ChevronRight size={18} className="text-[var(--text-3)]" />
        </div>

        {/* Menu */}
        <div className="rounded-[20px] bg-[var(--surface-1)] border border-[var(--border)] overflow-hidden">
          {MENU.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDetail(item.id)}
              className={`w-full flex items-center gap-3 px-4 h-14 text-left ${
                i < MENU.length - 1 ? "border-b border-[var(--border)]" : ""
              }`}
            >
              <item.Icon size={20} strokeWidth={1.75} className="text-[var(--text-2)]" />
              <span className="flex-1 text-[15px] font-medium">{item.label}</span>
              <ChevronRight size={18} className="text-[var(--text-3)]" />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="mt-6 w-full h-12 rounded-full border border-[var(--border)] text-[var(--pink)] font-medium flex items-center justify-center gap-2"
        >
          <LogOut size={18} strokeWidth={1.75} />
          Log out
        </button>
      </div>

      {/* Detail slide-over */}
      <AnimatePresence>
        {detail && (
          <m.div
            className="absolute inset-0 z-20 bg-[var(--bg-app)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-5 pt-2">
              <div className="flex items-center gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => setDetail(null)}
                  aria-label="Back"
                  className="w-10 h-10 rounded-full bg-[var(--surface-2)] flex items-center justify-center"
                >
                  <ArrowLeft size={20} strokeWidth={1.75} />
                </button>
                <h2 className="text-[20px] font-bold capitalize">
                  {MENU.find((m) => m.id === detail)?.label}
                </h2>
              </div>
              <div className="rounded-[20px] bg-[var(--surface-1)] border border-[var(--border)] p-6 text-center">
                <p className="text-[var(--text-2)] text-sm">
                  {MENU.find((m) => m.id === detail)?.label} settings panel.
                  All preferences are stored locally for this demo.
                </p>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
