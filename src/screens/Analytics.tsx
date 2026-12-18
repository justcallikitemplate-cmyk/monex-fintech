"use client";

import { useState, useMemo } from "react";
import { m } from "motion/react";
import { Bell } from "lucide-react";
import { ANALYTICS_DATA } from "@/lib/data";
import { snappy } from "@/lib/motion";

type Period = "monthly" | "weekly" | "daily";

export function AnalyticsScreen() {
  const [period, setPeriod] = useState<Period>("monthly");
  const data = ANALYTICS_DATA[period];
  const labels = ANALYTICS_DATA.labels[period];
  const max = Math.max(...data) * 1.15;
  const total = data.reduce((a, b) => a + b, 0);

  // Simple path for area chart
  const path = useMemo(() => {
    const w = 310;
    const h = 120;
    const step = w / (data.length - 1);
    const points = data.map((v, i) => {
      const x = i * step;
      const y = h - (v / max) * h;
      return [x, y] as [number, number];
    });
    let d = `M ${points[0][0]} ${points[0][1]}`;
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i];
      const [px, py] = points[i - 1];
      const cpx = (px + x) / 2;
      d += ` C ${cpx} ${py}, ${cpx} ${y}, ${x} ${y}`;
    }
    const area = `${d} L ${points[points.length - 1][0]} ${h} L 0 ${h} Z`;
    return { line: d, area };
  }, [data, max]);

  return (
    <div className="px-5 pt-1 pb-4">
      <header className="flex items-center justify-between mb-5">
        <h1 className="text-[20px] font-bold leading-[26px]">Analytics</h1>
        <button
          type="button"
          aria-label="Notifications"
          className="w-10 h-10 rounded-full bg-[var(--surface-2)] flex items-center justify-center"
        >
          <Bell size={20} strokeWidth={1.75} />
        </button>
      </header>

      {/* Segmented control */}
      <div className="relative flex bg-[var(--surface-1)] rounded-full p-1 mb-6">
        {(["monthly", "weekly", "daily"] as Period[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPeriod(p)}
            className={`relative z-10 flex-1 h-9 rounded-full text-[13px] font-medium capitalize transition-colors ${
              period === p ? "text-[var(--bg-app)]" : "text-[var(--text-2)]"
            }`}
          >
            {period === p && (
              <m.div
                layoutId="analytics-pill"
                className="absolute inset-0 bg-[var(--lime)] rounded-full"
                transition={snappy}
              />
            )}
            <span className="relative z-10">{p}</span>
          </button>
        ))}
      </div>

      {/* Total */}
      <div className="mb-4">
        <p className="text-[12px] text-[var(--text-2)] mb-1">Total Balance</p>
        <p className="text-[32px] font-semibold tabular-nums tracking-tight">
          ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </p>
      </div>

      {/* Area chart */}
      <div className="relative mb-6 rounded-[20px] bg-[var(--surface-1)] border border-[var(--border)] p-4 overflow-hidden">
        <svg viewBox="0 0 310 140" className="w-full h-[140px]" role="img" aria-label="Balance chart">
          <defs>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C6F51F" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#C6F51F" stopOpacity="0" />
            </linearGradient>
          </defs>
          <m.path
            d={path.area}
            fill="url(#areaGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
          <m.path
            d={path.line}
            fill="none"
            stroke="#C6F51F"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <div className="flex justify-between mt-1 px-1">
          {labels.filter((_, i) => i % Math.ceil(labels.length / 5) === 0 || i === labels.length - 1).map((l) => (
            <span key={l} className="text-[10px] text-[var(--text-3)]">
              {l}
            </span>
          ))}
        </div>
      </div>

      {/* Income / Expense bars */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="rounded-[20px] bg-[var(--surface-1)] border border-[var(--border)] p-4">
          <p className="text-[12px] text-[var(--text-2)] mb-1">Income</p>
          <p className="text-[20px] font-semibold text-[var(--lime)] tabular-nums">
            $8,240.00
          </p>
          <div className="mt-3 h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
            <m.div
              className="h-full rounded-full bg-[var(--lime)]"
              initial={{ width: 0 }}
              animate={{ width: "72%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
        <div className="rounded-[20px] bg-[var(--surface-1)] border border-[var(--border)] p-4">
          <p className="text-[12px] text-[var(--text-2)] mb-1">Expenses</p>
          <p className="text-[20px] font-semibold tabular-nums">$1,916.00</p>
          <div className="mt-3 h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
            <m.div
              className="h-full rounded-full bg-[var(--pink)]"
              initial={{ width: 0 }}
              animate={{ width: "28%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      </div>

      {/* Bar chart income */}
      <p className="text-[15px] font-semibold mb-3">Monthly overview</p>
      <div className="flex items-end gap-1.5 h-[100px] mb-2">
        {data.map((v, i) => (
          <m.div
            key={i}
            className="flex-1 rounded-t-md bg-[var(--surface-3)] origin-bottom"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: i * 0.03, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ height: `${(v / max) * 100}%` }}
            whileHover={{ backgroundColor: "var(--lime)" }}
          />
        ))}
      </div>
    </div>
  );
}
