"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from "react";
import {
  INITIAL_BALANCE,
  TRANSACTIONS,
  CRYPTO_ASSETS,
  type Transaction,
  type CryptoAsset,
} from "@/lib/data";

export type TabId = "home" | "analytics" | "crypto" | "settings" | "send";

export type CardState = "collapsed" | "front" | "back";

type MonexContextValue = {
  balance: number;
  transactions: Transaction[];
  crypto: CryptoAsset[];
  tab: TabId;
  cardState: CardState;
  setTab: (tab: TabId) => void;
  setCardState: (state: CardState) => void;
  sendMoney: (amount: number, to: string) => void;
  updateCryptoPrices: () => void;
};

const MonexContext = createContext<MonexContextValue | null>(null);

type ProviderProps = {
  children: ReactNode;
  initialTab?: TabId;
  initialCardState?: CardState;
  initialBalance?: number;
};

export function MonexProvider({
  children,
  initialTab = "home",
  initialCardState = "front",
  initialBalance = INITIAL_BALANCE,
}: ProviderProps) {
  const [balance, setBalance] = useState(initialBalance);
  const [transactions, setTransactions] = useState<Transaction[]>(TRANSACTIONS);
  const [crypto, setCrypto] = useState<CryptoAsset[]>(CRYPTO_ASSETS);
  const [tab, setTab] = useState<TabId>(initialTab);
  const [cardState, setCardState] = useState<CardState>(initialCardState);

  const sendMoney = useCallback((amount: number, to: string) => {
    setBalance((b) => Math.max(0, b - amount));
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      name: to,
      subtitle: "Transfer",
      amount: -amount,
      secondary: `-${amount.toFixed(2).replace(".", ",")} $`,
      monogram: to[0].toUpperCase(),
      monogramColor: "#C6F51F",
    };
    setTransactions((prev) => [newTx, ...prev]);
  }, []);

  const updateCryptoPrices = useCallback(() => {
    setCrypto((prev) =>
      prev.map((c) => {
        const delta = (Math.random() - 0.45) * 0.004; // ~±0.2%
        const newPrice = c.price * (1 + delta);
        const change = c.change24h + delta * 100;
        return {
          ...c,
          price: newPrice,
          change24h: change,
          value: c.amount * newPrice,
        };
      })
    );
  }, []);

  const value = useMemo(
    () => ({
      balance,
      transactions,
      crypto,
      tab,
      cardState,
      setTab,
      setCardState,
      sendMoney,
      updateCryptoPrices,
    }),
    [
      balance,
      transactions,
      crypto,
      tab,
      cardState,
      sendMoney,
      updateCryptoPrices,
    ]
  );

  return (
    <MonexContext.Provider value={value}>{children}</MonexContext.Provider>
  );
}

export function useMonex() {
  const ctx = useContext(MonexContext);
  if (!ctx) throw new Error("useMonex must be used within MonexProvider");
  return ctx;
}
