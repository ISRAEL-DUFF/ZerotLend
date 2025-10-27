"use client";

import * as React from "react";
import Link from "next/link";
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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { loans as allLoans, type Loan } from "@/lib/data";
import { HealthFactorBar } from "@/components/health-factor-bar";
import { ArrowUpRight, DollarSign, Wallet, MoreHorizontal, FileText, ShieldAlert, ArrowDown, ArrowUp, Undo2, Percent, ArrowRightLeft } from "lucide-react";
import { AssetIcon } from "@/components/icons/asset-icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DrawDialog } from "@/components/loans/draw-dialog";
import { RepayDialog } from "@/components/loans/repay-dialog";
import { WithdrawDialog } from "@/components/loans/withdraw-dialog";
import { useToast } from "@/hooks/use-toast";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { UtilizationChart } from "@/components/dashboard/utilization-chart";

export default function DashboardPage() {
  const [loans, setLoans] = React.useState<Loan[]>(allLoans);
  const [selectedLoan, setSelectedLoan] = React.useState<Loan | null>(null);
  const [isDrawDialogOpen, setDrawDialogOpen] = React.useState(false);
  const [isRepayDialogOpen, setRepayDialogOpen] = React.useState(false);
  const [isWithdrawDialogOpen, setWithdrawDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const showStaleOracleWarning = loans.some(loan => loan.state === 'Pending Liquidation');

  const handleDraw = (loan: Loan) => {
    setSelectedLoan(loan);
    setDrawDialogOpen(true);
  };
  
  const handleDrawConfirm = (loanId: string, amount: number) => {
    setLoans(prevLoans => prevLoans.map(loan => {
      if (loan.id === loanId) {
        const newDebt = loan.debtAsset.amount + amount;
        // This is a simplified HF calculation. A real one would use oracle prices.
        const newHf = loan.hfBps - (amount * 10);
        toast({
            title: "Draw Successful",
            description: `You have drawn ${amount} ${loan.debtAsset.symbol}.`,
        });
        return { ...loan, debtAsset: {...loan.debtAsset, amount: newDebt }, hfBps: newHf };
      }
      return loan;
    }));
  };

  const handleRepay = (loan: Loan) => {
    setSelectedLoan(loan);
    setRepayDialogOpen(true);
  };

  const handleRepayConfirm = (loanId: string, amount: number) => {
    setLoans(prevLoans => prevLoans.map(loan => {
      if (loan.id === loanId) {
        const newDebt = Math.max(0, loan.debtAsset.amount - amount);
        // This is a simplified HF calculation. A real one would use oracle prices.
        const newHf = loan.hfBps + (amount * 10);
        
        const isRepaid = newDebt === 0;

        toast({
            title: "Repayment Successful",
            description: `You have repaid ${amount} ${loan.debtAsset.symbol}.`,
        });

        return { 
          ...loan, 
          debtAsset: {...loan.debtAsset, amount: newDebt }, 
          hfBps: newHf,
          state: isRepaid ? 'Repaid' : loan.state
        };
      }
      return loan;
    }));
  };
  
  const handleWithdraw = (loan: Loan) => {
    setSelectedLoan(loan);
    setWithdrawDialogOpen(true);
  };

  const handleWithdrawConfirm = (loanId: string) => {
    setLoans(prevLoans => prevLoans.map(loan => 
      loan.id === loanId ? { ...loan, state: 'Closed' as const } : loan
    ));
    toast({
        title: "Withdrawal Successful",
        description: `Your collateral for loan ${loanId} has been returned.`,
    });
  };
  
  const activeLoans = loans.filter(l => l.state !== 'Closed' && l.state !== 'Repaid');

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Lent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$125,231.89</div>
              <p className="text-xs text-muted-foreground">+15.2% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Accrued Interest</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$2,350.00</div>
              <p className="text-xs text-muted-foreground">Across all active loans</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Offers</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+3</div>
              <p className="text-xs text-muted-foreground">2 paused, 1 exhausted</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Realized APR</CardTitle>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+8.1%</div>
              <p className="text-xs text-muted-foreground">Weighted average from all offers</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
           <RevenueChart />
           <UtilizationChart />
        </div>

        <Card>
            <CardHeader>
              <CardTitle>Loan Positions</CardTitle>
              <CardDescription>
                Overview of your current borrowing and lending positions.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
               {showStaleOracleWarning && (
                  <Alert variant="destructive">
                      <ShieldAlert className="h-4 w-4" />
                      <AlertTitle>Stale Oracle Data Detected</AlertTitle>
                      <AlertDescription>
                          The price feed for one or more assets is stale. Liquidation functions are temporarily paused. Your positions may be at risk.
                      </AlertDescription>
                  </Alert>
              )}
              {activeLoans.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assets</TableHead>
                      <TableHead className="text-center">Health</TableHead>
                      <TableHead className="text-right">Debt</TableHead>
                      <TableHead className="text-right">Interest</TableHead>
                      <TableHead className="text-center">Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activeLoans.map((loan) => (
                      <TableRow key={loan.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="flex -space-x-2">
                              <AssetIcon asset={loan.collateralAsset.symbol} className="h-6 w-6 rounded-full border-2 border-card" />
                              <AssetIcon asset={loan.debtAsset.symbol} className="h-6 w-6 rounded-full border-2 border-card" />
                            </div>
                            <div>
                              <div className="font-medium">{loan.collateralAsset.symbol} / {loan.debtAsset.symbol}</div>
                              <Badge variant={loan.role === 'Borrower' ? 'outline' : 'secondary'} className="text-xs">{loan.role}</Badge>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="flex justify-center">
                            <HealthFactorBar value={loan.hfBps} />
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {loan.debtAsset.amount.toLocaleString('en-US')} {loan.debtAsset.symbol}
                        </TableCell>
                         <TableCell className="text-right font-mono">
                           {loan.interest.toFixed(2)}%
                        </TableCell>
                        <TableCell className="text-center">
                            <Badge variant={
                                loan.state === 'Active' ? 'secondary' :
                                loan.state === 'Pending Liquidation' ? 'destructive' :
                                loan.state === 'Repaid' ? 'default' :
                                'outline'
                            }>{loan.state}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {loan.role === 'Borrower' && loan.state === 'Active' && (
                                <DropdownMenuItem onSelect={() => handleDraw(loan)}>
                                  <ArrowDown className="mr-2 h-4 w-4" />
                                  Draw
                                </DropdownMenuItem>
                              )}
                              {loan.role === 'Borrower' && loan.state === 'Active' && (
                                  <DropdownMenuItem onSelect={() => handleRepay(loan)}>
                                      <ArrowUp className="mr-2 h-4 w-4" />
                                      Repay
                                  </DropdownMenuItem>
                              )}
                              {loan.role === 'Borrower' && loan.state === 'Repaid' && (
                                  <DropdownMenuItem onSelect={() => handleWithdraw(loan)}>
                                      <Undo2 className="mr-2 h-4 w-4" />
                                      Withdraw
                                  </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="flex flex-col items-center justify-center gap-4 text-center h-64 border-2 border-dashed rounded-lg">
                    <div className="rounded-full border bg-secondary p-4">
                        <Wallet className="h-12 w-12 text-muted-foreground"/>
                    </div>
                    <h3 className="text-xl font-semibold">No Active Loans</h3>
                    <p className="text-muted-foreground">
                        You have no active borrowing or lending positions.
                    </p>
                    <Button asChild>
                        <Link href="/offers">
                            <ArrowRightLeft className="mr-2 h-4 w-4" />
                            Browse Offers
                        </Link>
                    </Button>
                </div>
              )}
            </CardContent>
          </Card>
      </div>
      {selectedLoan && (
        <DrawDialog
            open={isDrawDialogOpen}
            onOpenChange={setDrawDialogOpen}
            loan={selectedLoan}
            onConfirm={handleDrawConfirm}
        />
      )}
      {selectedLoan && (
        <RepayDialog
            open={isRepayDialogOpen}
            onOpenChange={setRepayDialogOpen}
            loan={selectedLoan}
            onConfirm={handleRepayConfirm}
        />
      )}
       {selectedLoan && (
        <WithdrawDialog
            open={isWithdrawDialogOpen}
            onOpenChange={setWithdrawDialogOpen}
            loan={selectedLoan}
            onConfirm={handleWithdrawConfirm}
        />
      )}
    </>
  );
}
