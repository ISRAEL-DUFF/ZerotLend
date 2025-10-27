
"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { Loan } from "@/lib/data";
import { Undo2, AlertTriangle, Banknote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const withdrawSchema = z.object({
  address: z.string().min(10, "Please enter a valid wallet address."),
});

type WithdrawFormValues = z.infer<typeof withdrawSchema>;

interface WithdrawDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  loan: Loan;
  onConfirm: (loanId: string) => void;
}

export function WithdrawDialog({ open, onOpenChange, loan, onConfirm }: WithdrawDialogProps) {
  const form = useForm<WithdrawFormValues>({
    resolver: zodResolver(withdrawSchema),
    defaultValues: {
      address: "",
    },
  });

  const onSubmit = (values: WithdrawFormValues) => {
    onConfirm(loan.id);
    onOpenChange(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Undo2 className="h-5 w-5" />
            Withdraw Collateral
          </DialogTitle>
          <DialogDescription>
            Your loan is fully repaid. You can now withdraw your collateral.
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <Card>
                <CardContent className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                       <span className="text-muted-foreground flex items-center gap-2"><Banknote /> Collateral to Withdraw</span>
                       <span className="font-mono">{loan.collateralAsset.amount.toLocaleString()} {loan.collateralAsset.symbol}</span>
                    </div>
                </CardContent>
            </Card>

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Destination Address</FormLabel>
                  <FormControl>
                    <Input placeholder={`Enter your ${loan.collateralAsset.symbol} wallet address`} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Irreversible Action</AlertTitle>
              <AlertDescription>
                Withdrawing collateral is an on-chain transaction that cannot be undone. Ensure the address is correct before proceeding.
              </AlertDescription>
            </Alert>
            
            <DialogFooter className="pt-4">
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit">Confirm Withdrawal</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
