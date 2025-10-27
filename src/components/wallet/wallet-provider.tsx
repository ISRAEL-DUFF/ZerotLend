"use client";

import { WalletProvider as SuiWalletProvider } from "@suiet/wallet-kit";
import '@suiet/wallet-kit/style.css';

export function WalletProvider({ children }: { children: React.ReactNode }) {
  return (
    <SuiWalletProvider>
        {children}
    </SuiWalletProvider>
  );
}
