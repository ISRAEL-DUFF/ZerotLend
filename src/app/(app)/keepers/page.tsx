"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { loans as allLoans, type Loan } from "@/lib/data";
import { HealthFactorBar } from "@/components/health-factor-bar";
import { AssetIcon } from "@/components/icons/asset-icons";
import { Bot, ShieldX, Zap } from "lucide-react";
import { LiquidationDialog } from "@/components/keepers/liquidation-dialog";
import { useToast } from "@/hooks/use-toast";

export default function KeepersPage() {
  const [loans, setLoans] = React.useState<Loan[]>(allLoans);
  const [selectedLoan, setSelectedLoan] = React.useState<Loan | null>(null);
  const [isLiquidationDialogOpen, setLiquidationDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const liquidationCandidates = loans.filter(
    (loan) => loan.hfBps < 10000 && loan.state === "Pending Liquidation"
  );

  const handleLiquidateClick = (loan: Loan) => {
    setSelectedLoan(loan);
    setLiquidationDialogOpen(true);
  };
  
  const handleConfirmLiquidation = (loanId: string) => {
    // Simulate API call to liquidate
    console.log(`Liquidating loan ${loanId}`);
    setLoans(prevLoans => prevLoans.filter(l => l.id !== loanId));
    toast({
        title: "Liquidation Successful",
        description: `Loan ${loanId} has been liquidated.`,
    });
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Keeper Console</CardTitle>
          <CardDescription>
            Monitor loans eligible for liquidation and execute liquidation tasks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {liquidationCandidates.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Loan ID</TableHead>
                  <TableHead>Assets</TableHead>
                  <TableHead className="text-center">Health</TableHead>
                  <TableHead className="text-right">Outstanding Debt</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {liquidationCandidates.map((loan) => (
                  <TableRow key={loan.id} className="bg-destructive/5 hover:bg-destructive/10">
                    <TableCell className="font-mono">{loan.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                            <AssetIcon asset={loan.collateralAsset.symbol} className="h-6 w-6 rounded-full border-2 border-card" />
                            <AssetIcon asset={loan.debtAsset.symbol} className="h-6 w-6 rounded-full border-2 border-card" />
                        </div>
                        <div className="font-medium">
                          {loan.collateralAsset.symbol} / {loan.debtAsset.symbol}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="flex justify-center">
                       <HealthFactorBar value={loan.hfBps} />
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {loan.debtAsset.amount.toLocaleString("en-US")}{" "}
                      {loan.debtAsset.symbol}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="destructive" size="sm" onClick={() => handleLiquidateClick(loan)}>
                        <Zap className="mr-2 h-4 w-4" />
                        Execute Liquidation
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 text-center h-64">
              <div className="rounded-full border bg-secondary p-4">
                <Bot className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold">No Liquidations Pending</h3>
              <p className="text-muted-foreground">
                All active loans are currently healthy.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
       {selectedLoan && (
        <LiquidationDialog
          open={isLiquidationDialogOpen}
          onOpenChange={setLiquidationDialogOpen}
          loan={selectedLoan}
          onConfirm={handleConfirmLiquidation}
        />
      )}
    </>
  );
}
