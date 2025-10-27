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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { loans as allLoans, portfolioData, type Loan } from "@/lib/data";
import { HealthFactorBar } from "@/components/health-factor-bar";
import { ArrowUpRight, DollarSign, Wallet, MoreHorizontal, FileText, ShieldAlert, ArrowDown, ArrowUp, Undo2 } from "lucide-react";
import { AssetIcon } from "@/components/icons/asset-icons";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { PieChart, Pie, Cell } from "recharts";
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

const chartConfig = {
  value: {
    label: "Value",
  },
  ...Object.fromEntries(portfolioData.map(d => [d.asset.toLowerCase(), {label: d.asset, color: d.fill}]))
};

export default function DashboardPage() {
  const [loans, setLoans] = React.useState<Loan[]>(allLoans);
  const [selectedLoan, setSelectedLoan] = React.useState<Loan | null>(null);
  const [isDrawDialogOpen, setDrawDialogOpen] = React.useState(false);
  const [isRepayDialogOpen, setRepayDialogOpen] = React.useState(false);
  const [isWithdrawDialogOpen, setWithdrawDialogOpen] = React.useState(false);
  const { toast } = useToast();

  const totalValue = portfolioData.reduce((acc, curr) => acc + curr.value, 0);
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
  
  const activeLoans = loans.filter(l => l.state !== 'Closed');

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value Locked</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,231.89</div>
              <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Your Balance</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$25,000.00</div>
              <p className="text-xs text-muted-foreground">Across all connected wallets</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{loans.filter(l => l.state === 'Active').length}</div>
              <p className="text-xs text-muted-foreground">{loans.filter(l => l.state === 'Pending Liquidation').length} pending liquidation</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Net APR</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+5.7%</div>
              <p className="text-xs text-muted-foreground">Realized from lending & borrowing</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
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
                          Liquidation functions are temporarily paused. Your positions may be at risk.
                      </AlertDescription>
                  </Alert>
              )}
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
                            {loan.state === 'Active' && (
                                <DropdownMenuItem onSelect={() => handleRepay(loan)}>
                                    <ArrowUp className="mr-2 h-4 w-4" />
                                    Repay
                                </DropdownMenuItem>
                            )}
                            {loan.state === 'Repaid' && (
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
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Portfolio</CardTitle>
              <CardDescription>Your asset distribution across all positions.</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={portfolioData}
                    dataKey="value"
                    nameKey="asset"
                    innerRadius={60}
                    strokeWidth={5}
                  >
                    {portfolioData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>
              <div className="mt-4 flex flex-col gap-2 text-sm">
                  {portfolioData.map(item => (
                      <div key={item.asset} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                              <span className="h-2 w-2 rounded-full" style={{backgroundColor: item.fill}} />
                              <span>{item.asset}</span>
                          </div>
                          <span className="font-medium">{((item.value / totalValue) * 100).toFixed(0)}%</span>
                      </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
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
