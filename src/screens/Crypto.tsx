"use client";

import { useEffect, useRef } from "react";
import { m } from "motion/react";
import { Bell, TrendingUp, Send, Download } from "lucide-react";
import { useMonex } from "@/context/MonexContext";
import { splitBalance, formatPercent } from "@/lib/format";
import { scalePress } from "@/lib/motion";

export function CryptoScreen() {
  const { balance, crypto, updateCryptoPrices } = useMonex();
  const { whole, decimal } = splitBalance(balance);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const start = () => {
      intervalRef.current = setInterval(updateCryptoPrices, 2500);
    };
    const stop = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };

    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [updateCryptoPrices]);

  return (
    <div className="px-5 pt-1 pb-4">
      <header className="flex items-center justify-between mb-5">
        <h1 className="text-[20px] font-bold leading-[26px]">Crypto</h1>
        <button
          type="button"
          aria-label="Notifications"
          className="w-10 h-10 rounded-full bg-[var(--surface-2)] flex items-center justify-center"
        >
          <Bell size={20} strokeWidth={1.75} />
        </button>
      </header>

      {/* Portfolio balance */}
      <div className="mb-5">
        <p className="text-[12px] text-[var(--text-2)] mb-1">Portfolio value</p>
        <p className="text-[40px] font-semibold leading-[44px] tracking-[-0.02em] tabular-nums">
          ${whole}
          <span className="ml-[0.12em] text-[28px] text-[var(--text-2)]">
            .{decimal}
          </span>
        </p>
        <p className="text-[13px] text-[var(--lime)] mt-1">+2.34% today</p>
      </div>

      {/* Actions */}
      <div className="flex justify-around mb-7">
        {[
          { label: "Trade", Icon: TrendingUp },
          { label: "Send", Icon: Send },
          { label: "Receive", Icon: Download },
        ].map(({ label, Icon }) => (
          <m.button
            key={label}
            type="button"
            className="flex flex-col items-center gap-2"
            {...scalePress}
          >
            <div className="w-12 h-12 rounded-full bg-[var(--surface-2)] flex items-center justify-center">
              <Icon size={20} strokeWidth={1.75} />
            </div>
            <span className="text-[12px] text-[var(--text-2)] font-medium">{label}</span>
          </m.button>
        ))}
      </div>

      {/* Assets list */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[15px] font-semibold">All crypto</h2>
        <button type="button" className="text-[12px] text-[var(--text-2)]">
          See all
        </button>
      </div>

      <div className="space-y-2">
        {crypto.map((c) => {
          const positive = c.change24h >= 0;
          return (
            <div
              key={c.id}
              className="flex items-center gap-3 h-[72px] px-3 rounded-[20px] bg-[var(--surface-1)] border border-[var(--border)]"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ background: c.color }}
              >
                {c.symbol.slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-semibold">{c.name}</p>
                <p className="text-[12px] text-[var(--text-2)]">
                  {c.amount} {c.symbol}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[14px] font-semibold tabular-nums">
                  $
                  {c.price.toLocaleString("en-US", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  }).replace(",", "\u202F")}
                </p>
                <p
                  className={`text-[12px] tabular-nums ${
                    positive ? "text-[var(--lime)]" : "text-[var(--pink)]"
                  }`}
                >
                  {formatPercent(c.change24h)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
