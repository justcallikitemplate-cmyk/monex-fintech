"use client";

import { useId } from "react";
import { LayoutGroup, AnimatePresence, m } from "motion/react";
import { MonexProvider, useMonex, type TabId, type CardState } from "@/context/MonexContext";
import { BottomNav } from "@/components/nav/BottomNav";
import { HomeScreen } from "@/screens/Home";
import { AnalyticsScreen } from "@/screens/Analytics";
import { CryptoScreen } from "@/screens/Crypto";
import { SettingsScreen } from "@/screens/Settings";
import { SendMoneyScreen } from "@/screens/SendMoney";

type MonexAppProps = {
  initialTab?: TabId;
  initialCardState?: CardState;
  initialBalance?: number;
  /** When true, hide the bottom nav (for some showcase frames) */
  hideNav?: boolean;
  className?: string;
};

export function MonexApp(props: MonexAppProps) {
  const layoutId = useId();
  return (
    <MonexProvider
      initialTab={props.initialTab}
      initialCardState={props.initialCardState}
      initialBalance={props.initialBalance}
    >
      <LayoutGroup id={layoutId}>
        <MonexAppInner hideNav={props.hideNav} className={props.className} />
      </LayoutGroup>
    </MonexProvider>
  );
}

function MonexAppInner({
  hideNav,
  className = "",
}: {
  hideNav?: boolean;
  className?: string;
}) {
  const { tab, setTab } = useMonex();

  return (
    <div className={`relative w-full h-full flex flex-col bg-[var(--bg-app)] ${className}`}>
      <div
        className={`flex-1 overflow-y-auto no-scrollbar ${
          hideNav ? "pb-4" : "pb-[100px]"
        }`}
      >
        <AnimatePresence mode="wait">
          {tab === "home" && (
            <m.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <HomeScreen />
            </m.div>
          )}
          {tab === "analytics" && (
            <m.div
              key="analytics"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <AnalyticsScreen />
            </m.div>
          )}
          {tab === "crypto" && (
            <m.div
              key="crypto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CryptoScreen />
            </m.div>
          )}
          {tab === "settings" && (
            <m.div
              key="settings"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <SettingsScreen />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {!hideNav && (
        <BottomNav
          active={tab === "send" ? "home" : (tab as Exclude<TabId, "send">)}
          onChange={(t) => setTab(t)}
          onFab={() => setTab("send")}
        />
      )}

      <AnimatePresence>
        {tab === "send" && (
          <SendMoneyScreen onBack={() => setTab("home")} />
        )}
      </AnimatePresence>
    </div>
  );
}
