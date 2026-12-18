"use client";

import { useState, useCallback, useEffect } from "react";
import { m, AnimatePresence } from "motion/react";
import { ArrowLeft, Check, Delete } from "lucide-react";
import { useMonex } from "@/context/MonexContext";
import { CONTACTS, QUICK_AMOUNTS } from "@/lib/data";
import { snappy, bouncy, inOutQuart } from "@/lib/motion";

export function SendMoneyScreen({ onBack }: { onBack: () => void }) {
  const { balance, sendMoney } = useMonex();
  const [amount, setAmount] = useState("0");
  const [selectedContact, setSelectedContact] = useState(CONTACTS[0]);
  const [status, setStatus] = useState<"input" | "sending" | "success">("input");
  const [error, setError] = useState(false);

  const numAmount = parseFloat(amount) || 0;
  const insufficient = numAmount > balance;

  const appendDigit = useCallback(
    (d: string) => {
      if (status !== "input") return;
      setError(false);
      setAmount((prev) => {
        if (d === "." && prev.includes(".")) return prev;
        if (prev === "0" && d !== ".") return d;
        const next = prev + d;
        const parts = next.split(".");
        if (parts[1] && parts[1].length > 2) return prev;
        if (parts[0].replace(/\D/g, "").length > 9) return prev;
        return next;
      });
    },
    [status]
  );

  const backspace = useCallback(() => {
    if (status !== "input") return;
    setError(false);
    setAmount((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
  }, [status]);

  const setQuick = (v: number) => {
    setError(false);
    setAmount(v.toString());
  };

  const handleSend = () => {
    if (numAmount <= 0 || insufficient) {
      setError(true);
      return;
    }
    setStatus("sending");
    setTimeout(() => {
      sendMoney(numAmount, selectedContact.name);
      setStatus("success");
      setTimeout(() => {
        onBack();
      }, 1800);
    }, 900);
  };

  // Physical keyboard support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (status !== "input") return;
      if (/^[0-9.]$/.test(e.key)) {
        e.preventDefault();
        appendDigit(e.key);
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        backspace();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [status, appendDigit, backspace]);

  const displayAmount = (() => {
    const n = parseFloat(amount) || 0;
    const [w, d] = n.toFixed(2).split(".");
    return { whole: w.replace(/\B(?=(\d{3})+(?!\d))/g, ","), decimal: d };
  })();

  return (
    <div className="absolute inset-0 z-40 bg-[var(--bg-app)] flex flex-col">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <m.div
            key="success"
            className="flex-1 flex flex-col items-center justify-center px-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={bouncy}
          >
            <m.div
              className="w-[72px] h-[72px] rounded-full bg-[var(--lime)] flex items-center justify-center mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...bouncy, delay: 0.1 }}
            >
              <Check size={36} strokeWidth={2.5} className="text-[var(--bg-app)]" />
            </m.div>
            <m.p
              className="text-[24px] font-bold mb-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              Sent!
            </m.p>
            <m.p
              className="text-[var(--text-2)] text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              ${numAmount.toFixed(2)} to {selectedContact.name}
            </m.p>
          </m.div>
        ) : (
          <m.div
            key="input"
            className="flex-1 flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 pt-2 pb-4">
              <button
                type="button"
                onClick={onBack}
                aria-label="Back"
                className="w-10 h-10 rounded-full bg-[var(--surface-2)] flex items-center justify-center"
              >
                <ArrowLeft size={20} strokeWidth={1.75} />
              </button>
              <h1 className="text-[20px] font-bold">Send Money</h1>
            </div>

            {/* Contacts */}
            <div className="px-5 mb-5">
              <p className="text-[12px] text-[var(--text-2)] mb-3">Send to</p>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {CONTACTS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedContact(c)}
                    className="flex flex-col items-center gap-1.5 shrink-0"
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white relative ${
                        selectedContact.id === c.id
                          ? "ring-2 ring-[var(--lime)] ring-offset-2 ring-offset-[var(--bg-app)]"
                          : ""
                      }`}
                      style={{ background: c.monogramColor }}
                    >
                      {c.monogram}
                    </div>
                    <span className="text-[11px] text-[var(--text-2)]">{c.name}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="flex flex-col items-center gap-1.5 shrink-0"
                >
                  <div className="w-12 h-12 rounded-full border border-dashed border-[var(--text-3)] flex items-center justify-center text-[var(--text-3)] text-xl">
                    +
                  </div>
                  <span className="text-[11px] text-[var(--text-3)]">Add New</span>
                </button>
              </div>
            </div>

            {/* Amount display */}
            <div className="px-5 mb-4 text-center">
              <m.p
                className={`text-[48px] font-semibold leading-[52px] tabular-nums tracking-tight ${
                  error || insufficient ? "text-[var(--pink)]" : "text-white"
                }`}
                animate={error ? { x: [0, -8, 8, -6, 6, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                ${displayAmount.whole}
                <span className="text-[32px] text-[var(--text-2)]">
                  .{displayAmount.decimal}
                </span>
              </m.p>
              {(error || insufficient) && (
                <p className="text-[12px] text-[var(--pink)] mt-1">
                  Insufficient balance
                </p>
              )}
              <p className="text-[12px] text-[var(--text-3)] mt-1">
                Available ${balance.toFixed(2)}
              </p>
            </div>

            {/* Quick amounts */}
            <div className="flex justify-center gap-2 px-5 mb-5">
              {QUICK_AMOUNTS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setQuick(v)}
                  className={`h-8 px-4 rounded-full text-[13px] font-medium transition-colors ${
                    numAmount === v
                      ? "bg-[var(--lime)] text-[var(--bg-app)]"
                      : "bg-[var(--surface-2)] text-[var(--text-2)]"
                  }`}
                >
                  ${v}
                </button>
              ))}
            </div>

            {/* Keypad */}
            <div className="flex-1 px-6 pb-4 grid grid-cols-3 gap-3 content-end">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"].map(
                (key) => (
                  <m.button
                    key={key}
                    type="button"
                    onClick={() =>
                      key === "del" ? backspace() : appendDigit(key)
                    }
                    className="h-14 rounded-2xl bg-[var(--surface-2)] text-[22px] font-medium flex items-center justify-center active:bg-[var(--surface-3)]"
                    whileTap={{ scale: 0.92 }}
                    transition={{ duration: 0.08 }}
                  >
                    {key === "del" ? (
                      <Delete size={22} strokeWidth={1.75} />
                    ) : (
                      key
                    )}
                  </m.button>
                )
              )}
            </div>

            {/* CTA */}
            <div className="px-5 pb-6 safe-bottom">
              <m.button
                type="button"
                onClick={handleSend}
                disabled={status === "sending" || numAmount <= 0}
                className="w-full h-14 rounded-full bg-[var(--lime)] text-[var(--bg-app)] font-semibold text-[16px] disabled:opacity-40 flex items-center justify-center"
                whileTap={{ scale: 0.97 }}
              >
                {status === "sending" ? (
                  <m.div
                    className="w-6 h-6 border-2 border-[var(--bg-app)] border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                  />
                ) : (
                  `Send $${numAmount.toFixed(2)}`
                )}
              </m.button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
