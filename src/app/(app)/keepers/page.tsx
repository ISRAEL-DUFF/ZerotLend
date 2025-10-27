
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
import { Button } from "@/components/ui/button";
import { loans as allLoans, type Loan } from "@/lib/data";
import { HealthFactorBar } from "@/components/health-factor-bar";
import { AssetIcon } from "@/components/icons/asset-icons";
import { Bot, Zap, AreaChart } from "lucide-react";
import { LiquidationDialog } from "@/components/keepers/liquidation-dialog";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function KeepersPage() {
  const [loans, setLoans] = React.useState<Loan[]>(allLoans);
  const [selectedLoan, setSelectedLoan] = React.useState<Loan | null>(null);
  const [isLiquidationDialogOpen, setLiquidationDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const liquidationCandidates = loans.filter(
    (loan) => loan.hfBps < 10000 && (loan.state === "Pending Liquidation" || loan.state === "Active")
  );

  const handleLiquidateClick = (loan: Loan) => {
    setSelectedLoan(loan);
    setLiquidationDialogOpen(true);
  };
  
  const handleConfirmLiquidation = (loanId: string) => {
    // Simulate API call to liquidate
    setLoans(prevLoans => prevLoans.map(l => l.id === loanId ? {...l, state: 'Closed'} as Loan : l).filter(l => l.id !== loanId));
    toast({
        title: "Liquidation Successful",
        description: `Loan ${loanId} has been liquidated.`,
    });
    setLiquidationDialogOpen(false);
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Keeper Status</CardTitle>
                    <CardDescription>Monitor your keeper's performance and SLA.</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="flex flex-col items-center justify-center gap-4 text-center h-48 rounded-lg bg-muted/50">
                        <div className="rounded-full border bg-background p-3">
                            <AreaChart className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-semibold">SLA Chart Coming Soon</h3>
                        <p className="text-sm text-muted-foreground px-4">A chart visualizing transaction inclusion latency and SLA breaches will be displayed here.</p>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Auto-Liquidation Bot</CardTitle>
                    <CardDescription>Configure and monitor the automated liquidation agent.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center gap-4 text-center h-48">
                    <div className="rounded-full border bg-background p-4">
                        <Bot className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold">Bot Control Disabled</h3>
                    <p className="text-muted-foreground text-sm">The auto-liquidation feature will be configurable here.</p>
                </CardContent>
            </Card>
        </div>


        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <CardTitle>Liquidation Candidates</CardTitle>
                    <CardDescription>
                        Monitor loans eligible for liquidation and execute tasks.
                    </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <Input placeholder="Filter by asset..." className="w-full sm:w-auto" />
                    <Select>
                        <SelectTrigger className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Sort by Health Factor" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="asc">Ascending</SelectItem>
                            <SelectItem value="desc">Descending</SelectItem>
                        </SelectContent>
                    </Select>
                     <Button variant="outline" disabled>Batch Execute</Button>
                </div>
            </div>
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
              <div className="flex flex-col items-center justify-center gap-4 text-center h-64 border-2 border-dashed rounded-lg">
                <div className="rounded-full border bg-secondary p-4">
                  <Bot className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold">No Liquidations Pending</h3>
                <p className="text-muted-foreground">
                  All active loans are currently healthy. The console is monitoring for positions at risk.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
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
