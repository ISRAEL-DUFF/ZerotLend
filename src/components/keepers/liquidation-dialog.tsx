
"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Loan } from "@/lib/data";
import { ShieldAlert, Zap, Banknote, Scale, Copy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { HealthFactorBar } from "../health-factor-bar";
import { useToast } from "@/hooks/use-toast";

interface LiquidationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  loan: Loan;
  onConfirm: (loanId: string) => void;
}

export function LiquidationDialog({ open, onOpenChange, loan, onConfirm }: LiquidationDialogProps) {
  const { toast } = useToast();
  
  const handleConfirm = () => {
    onConfirm(loan.id);
    onOpenChange(false);
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(loan.id);
    toast({
        title: "Loan ID Copied",
        description: "The loan ID has been copied to your clipboard.",
    });
  }
  
  // Simplified for display
  const maxRepayAmount = loan.debtAsset.amount;
  const collateralToSeize = loan.collateralAsset.amount * 0.5; // Example calculation

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-destructive" />
            Confirm Liquidation
          </DialogTitle>
          <DialogDescription>
            You are about to liquidate a loan. This action is irreversible.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
            <Card>
                <CardContent className="p-4 space-y-3">
                     <div className="flex items-center justify-between text-sm">
                       <span className="text-muted-foreground flex items-center gap-2">Loan ID</span>
                        <div className="flex items-center gap-2 font-mono">
                            <span>{loan.id}</span>
                            <Button variant="ghost" size="icon" className="h-6 w-6" onClick={handleCopyId}>
                                <Copy className="h-3 w-3" />
                            </Button>
                        </div>
                    </div>
                     <div className="flex items-center justify-between text-sm">
                       <span className="text-muted-foreground flex items-center gap-2"><Scale/> Current Health</span>
                       <HealthFactorBar value={loan.hfBps} />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                       <span className="text-muted-foreground flex items-center gap-2"><Banknote /> Max Repay Amount</span>
                       <span className="font-mono">{maxRepayAmount.toLocaleString()} {loan.debtAsset.symbol}</span>
                    </div>
                     <div className="flex items-center justify-between text-sm">
                       <span className="text-muted-foreground flex items-center gap-2"><Banknote /> Collateral to Seize</span>
                       <span className="font-mono">{collateralToSeize.toLocaleString()} {loan.collateralAsset.symbol}</span>
                    </div>
                </CardContent>
            </Card>

            <Alert variant="destructive">
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle>Irreversible On-Chain Action</AlertTitle>
              <AlertDescription>
                This action will trigger an on-chain transaction to liquidate the position and cannot be undone. Ensure all parameters are correct before proceeding.
              </AlertDescription>
            </Alert>
        </div>
        
        <DialogFooter className="pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="button" variant="destructive" onClick={handleConfirm}>Execute Liquidation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
