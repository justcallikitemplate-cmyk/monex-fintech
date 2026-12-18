"use client";

import { Home, BarChart3, Bitcoin, Settings, Plus } from "lucide-react";
import { m } from "motion/react";
import type { TabId } from "@/context/MonexContext";

type BottomNavProps = {
  active: Exclude<TabId, "send">;
  onChange: (tab: Exclude<TabId, "send">) => void;
  onFab: () => void;
};

const tabs: { id: Exclude<TabId, "send">; label: string; Icon: typeof Home }[] = [
  { id: "home", label: "Home", Icon: Home },
  { id: "analytics", label: "Analytics", Icon: BarChart3 },
  { id: "crypto", label: "Crypto", Icon: Bitcoin },
  { id: "settings", label: "Settings", Icon: Settings },
];

export function BottomNav({ active, onChange, onFab }: BottomNavProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-30">
      <div
        className="relative h-[84px] px-2 pt-2 safe-bottom"
        style={{
          background: "rgba(11,14,21,0.82)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="flex items-start justify-around h-full">
          {tabs.slice(0, 2).map(({ id, label, Icon }) => (
            <NavItem
              key={id}
              label={label}
              Icon={Icon}
              active={active === id}
              onClick={() => onChange(id)}
            />
          ))}
          <div className="w-[52px]" />
          {tabs.slice(2).map(({ id, label, Icon }) => (
            <NavItem
              key={id}
              label={label}
              Icon={Icon}
              active={active === id}
              onClick={() => onChange(id)}
            />
          ))}
        </div>

        <m.button
          type="button"
          aria-label="Send money"
          onClick={onFab}
          className="absolute left-1/2 -translate-x-1/2 -top-[8px] w-[52px] h-[52px] rounded-full bg-[var(--lime)] fab-glow flex items-center justify-center"
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.1 }}
        >
          <Plus size={26} strokeWidth={2.5} className="text-[var(--bg-app)]" />
        </m.button>
      </div>
    </div>
  );
}

function NavItem({
  label,
  Icon,
  active,
  onClick,
}: {
  label: string;
  Icon: typeof Home;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-1 w-[64px] pt-1"
      aria-label={label}
      aria-current={active ? "page" : undefined}
    >
      <Icon
        size={22}
        strokeWidth={1.75}
        className={active ? "text-white" : "text-[var(--text-3)]"}
      />
      <span
        className={`text-[11px] font-medium leading-[14px] ${
          active ? "text-white" : "text-[var(--text-3)]"
        }`}
      >
        {label}
      </span>
    </button>
  );
}
