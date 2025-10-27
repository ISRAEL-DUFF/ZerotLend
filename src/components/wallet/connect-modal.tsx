"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useWallet, AllDefaultWallets } from "@suiet/wallet-kit";
import { Button } from "../ui/button";
import Image from 'next/image';

interface ConnectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ConnectModal({ open, onOpenChange }: ConnectModalProps) {
  const { select } = useWallet();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
          <DialogDescription>
            Choose your preferred Sui wallet to connect to the app.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 flex flex-col gap-2">
          {AllDefaultWallets.map((wallet) => (
            <Button
              key={wallet.name}
              variant="outline"
              className="flex h-auto justify-start gap-4 p-4"
              onClick={() => {
                select(wallet.name);
                onOpenChange(false);
              }}
            >
              <Image
                src={wallet.iconUrl}
                alt={wallet.name}
                width={32}
                height={32}
              />
              <span className="text-lg font-semibold">{wallet.name}</span>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
