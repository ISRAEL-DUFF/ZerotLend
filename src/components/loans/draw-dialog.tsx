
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
import { ArrowDown, Info, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { HealthFactorBar } from "../health-factor-bar";

const drawSchema = z.object({
  amount: z.coerce.number().positive("Amount must be a positive number."),
});

type DrawFormValues = z.infer<typeof drawSchema>;

interface DrawDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  loan: Loan;
  onConfirm: (loanId: string, amount: number) => void;
}

export function DrawDialog({ open, onOpenChange, loan, onConfirm }: DrawDialogProps) {
  const form = useForm<DrawFormValues>({
    resolver: zodResolver(drawSchema),
    defaultValues: {
      amount: 0,
    },
  });
  
  const watchedAmount = form.watch("amount");

  // This is a simplified calculation. A real app would use oracle prices.
  const newHfBps = loan.hfBps - (watchedAmount * 10);
  const maxDrawable = (loan.hfBps - 10000) / 10; // simplified
  
  const onSubmit = (values: DrawFormValues) => {
    onConfirm(loan.id, values.amount);
    onOpenChange(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ArrowDown className="h-5 w-5" />
            Draw from Loan
          </DialogTitle>
          <DialogDescription>
            Draw additional {loan.debtAsset.symbol} from your loan position.
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount to Draw</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="0.00" {...field} />
                  </FormControl>
                   <p className="text-xs text-muted-foreground">Max available to draw: {maxDrawable > 0 ? maxDrawable.toFixed(2) : 0} {loan.debtAsset.symbol}</p>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Card>
                <CardContent className="p-3 space-y-3">
                    <h4 className="text-sm font-medium">Impact on Health Factor</h4>
                    <div className="flex items-center justify-between">
                       <span className="text-sm text-muted-foreground">Current</span>
                       <HealthFactorBar value={loan.hfBps} />
                    </div>
                     <div className="flex items-center justify-between">
                       <span className="text-sm text-muted-foreground">New</span>
                       <HealthFactorBar value={newHfBps} />
                    </div>
                </CardContent>
            </Card>

            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Irreversible Action</AlertTitle>
              <AlertDescription>
                Drawing funds is an on-chain transaction that cannot be undone. Ensure the amount is correct before proceeding.
              </AlertDescription>
            </Alert>
            
            <DialogFooter className="pt-4">
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={watchedAmount <= 0 || watchedAmount > maxDrawable}>Confirm Draw</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
