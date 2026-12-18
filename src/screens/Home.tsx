"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import {
  Bell,
  ArrowUp,
  ArrowDown,
  ArrowLeftRight,
  ChevronDown,
  Copy,
  Check,
} from "lucide-react";
import { useMonex } from "@/context/MonexContext";
import { splitBalance, formatMoney } from "@/lib/format";
import { snappy, scalePress } from "@/lib/motion";

export function HomeScreen() {
  const { balance, transactions, cardState, setCardState } = useMonex();
  const [copied, setCopied] = useState(false);
  const { whole, decimal } = splitBalance(balance);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("4532 1189 7721 3281");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  const toggleCard = () => {
    if (cardState === "collapsed") setCardState("front");
    else if (cardState === "front") setCardState("back");
    else setCardState("front");
  };

  return (
    <div className="px-5 pt-1 pb-4">
      {/* Header */}
      <header className="flex items-center justify-between mb-5">
        <h1 className="text-[20px] font-bold leading-[26px]">Home</h1>
        <button
          type="button"
          aria-label="Notifications"
          className="relative w-10 h-10 rounded-full bg-[var(--surface-2)] flex items-center justify-center"
        >
          <Bell size={20} strokeWidth={1.75} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[var(--lime)]" />
        </button>
      </header>

      {/* Card Stack */}
      <div className="relative mb-6 mx-auto max-w-[350px]">
        {/* Lime Standard card (back layer when collapsed) */}
        <m.div
          className="card-standard rounded-[28px] w-full overflow-hidden cursor-pointer"
          style={{
            aspectRatio: "1.586",
            height: cardState === "collapsed" ? 36 : undefined,
          }}
          animate={{
            height: cardState === "collapsed" ? 36 : "auto",
            scale: cardState === "collapsed" ? 0.94 : 1,
            y: cardState === "collapsed" ? 0 : 0,
          }}
          transition={snappy}
          onClick={() => cardState === "collapsed" && setCardState("front")}
        >
          {cardState !== "collapsed" && (
            <div className="p-5 h-full flex flex-col justify-between text-[var(--bg-app)] min-h-[200px]">
              <div className="flex justify-between items-start">
                <span className="text-sm font-semibold opacity-80">Standard</span>
                <span className="text-xs font-medium opacity-70 tracking-wider">VISA</span>
              </div>
              <div className="flex gap-3 tracking-[0.2em] text-sm font-medium opacity-90">
                <span>••••</span>
                <span>••••</span>
                <span>••••</span>
                <span>3281</span>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[11px] opacity-70 mb-0.5">Balance</p>
                  <p className="text-[22px] font-semibold tabular-nums">
                    ${whole}
                    <span className="ml-[0.12em] text-[18px]">.{decimal}</span>
                  </p>
                </div>
                <p className="text-[11px] opacity-70">Valid Thru 06/28</p>
              </div>
            </div>
          )}
        </m.div>

        {/* Balance card (front) */}
        <m.div
          className="relative mt-3 rounded-[28px] bg-[var(--surface-1)] border border-[var(--border)] overflow-hidden cursor-pointer"
          style={{ minHeight: 140 }}
          onClick={toggleCard}
          layout
        >
          {/* Notch */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-7 bg-[var(--bg-app)]"
            style={{
              borderRadius: "0 0 28px 28px",
              maskImage:
                "radial-gradient(circle at 50% 0, transparent 14px, black 14.5px)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 0, transparent 14px, black 14.5px)",
            }}
          />
          <button
            type="button"
            className="absolute top-1 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[var(--surface-2)] flex items-center justify-center z-10"
            onClick={(e) => {
              e.stopPropagation();
              toggleCard();
            }}
            aria-label="Toggle card"
          >
            <ChevronDown
              size={16}
              className={`transition-transform ${cardState === "back" ? "rotate-180" : ""}`}
            />
          </button>

          <div className="p-5 pt-8">
            <AnimatePresence mode="wait">
              {cardState !== "back" ? (
                <m.div
                  key="front"
                  initial={{ opacity: 0, rotateY: -90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: 90 }}
                  transition={{ duration: 0.4 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <p className="text-[12px] text-[var(--text-2)] mb-1">Total balance</p>
                  <p className="text-[40px] font-semibold leading-[44px] tracking-[-0.02em] tabular-nums">
                    ${whole}
                    <span className="ml-[0.12em] text-[28px] text-[var(--text-2)]">
                      .{decimal}
                    </span>
                  </p>
                </m.div>
              ) : (
                <m.div
                  key="back"
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -90 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-3"
                >
                  <p className="text-[12px] text-[var(--text-2)]">Card number</p>
                  <div className="flex items-center gap-2">
                    <p className="text-[18px] font-semibold tracking-wider tabular-nums">
                      4532 1189 7721 3281
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopy();
                      }}
                      aria-label="Copy card number"
                      className="p-1.5 rounded-lg bg-[var(--surface-2)]"
                    >
                      {copied ? (
                        <Check size={14} className="text-[var(--lime)]" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  </div>
                  <div className="flex gap-8">
                    <div>
                      <p className="text-[11px] text-[var(--text-3)]">CVV</p>
                      <p className="text-[15px] font-medium">•••</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[var(--text-3)]">Expiry</p>
                      <p className="text-[15px] font-medium">06/28</p>
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </m.div>
      </div>

      {/* Action buttons */}
      <div className="flex justify-around mb-7">
        {[
          { label: "Withdraw", Icon: ArrowUp },
          { label: "Top up", Icon: ArrowDown },
          { label: "Exchange", Icon: ArrowLeftRight },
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

      {/* Transactions */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[15px] font-semibold">Latest transactions</h2>
        <button type="button" className="text-[12px] text-[var(--text-2)] font-medium">
          See all
        </button>
      </div>

      <div className="space-y-2">
        {transactions.slice(0, 5).map((tx) => (
          <div
            key={tx.id}
            className="flex items-center gap-3 h-16 px-3 rounded-[20px] bg-[var(--surface-1)] border border-[var(--border)]"
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white shrink-0"
              style={{ background: tx.monogramColor || "var(--surface-2)" }}
            >
              {tx.monogram || tx.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold truncate">{tx.name}</p>
              <p className="text-[12px] text-[var(--text-2)]">{tx.subtitle}</p>
            </div>
            <div className="text-right">
              <p
                className={`text-[14px] font-semibold tabular-nums ${
                  tx.amount < 0 ? "text-white" : "text-[var(--lime)]"
                }`}
              >
                {tx.secondary || formatMoney(tx.amount)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
