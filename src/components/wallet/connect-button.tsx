"use client";

import { useState } from "react";
import { useWallet } from "@suiet/wallet-kit";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/layout/user-nav";
import { ConnectModal } from "./connect-modal";

export function ConnectButton() {
  const wallet = useWallet();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (wallet.connected) {
    return <UserNav />;
  }

  return (
    <>
      <Button onClick={() => setIsModalOpen(true)}>Connect Wallet</Button>
      <ConnectModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
}
