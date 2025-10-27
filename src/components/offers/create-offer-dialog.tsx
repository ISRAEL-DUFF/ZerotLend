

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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { riskParameters } from "@/lib/data";
import type { Offer } from "@/lib/data";
import { ArrowLeft, ArrowRight, FileText, Banknote, SlidersHorizontal, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const allAssets = Array.from(new Set(riskParameters.map(p => p.asset.symbol)));

const createOfferSchema = z.object({
  collateralAssets: z.array(z.string()).min(1, "Please select at least one collateral asset."),
  borrowAsset: z.string({ required_error: "Please select a borrow asset." }),
  maxLtvBps: z.coerce.number().int().min(1).max(9500, "LTV cannot exceed 95%."),
  ltBps: z.coerce.number().int().min(1).max(9800, "Liquidation threshold cannot exceed 98%."),
  rateModel: z.string().min(1, "Please specify an interest rate model."),
  capacity: z.coerce.number().positive("Capacity must be a positive number."),
}).refine(data => !data.collateralAssets.includes(data.borrowAsset), {
    message: "Borrow asset cannot be one of the collateral assets.",
    path: ["borrowAsset"],
});

type CreateOfferValues = z.infer<typeof createOfferSchema>;
type CreateOfferSubmit = Omit<Offer, 'id' | 'availableCapacity' | 'status' | 'lender'>;


interface CreateOfferDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateOffer: (offer: CreateOfferSubmit) => void;
}

const STEPS = [
    { id: 'assets', title: 'Define Assets', icon: Banknote },
    { id: 'terms', title: 'Set Terms', icon: SlidersHorizontal },
    { id: 'review', title: 'Review & Submit', icon: FileText },
]

export function CreateOfferDialog({ open, onOpenChange, onCreateOffer }: CreateOfferDialogProps) {
  const [currentStep, setCurrentStep] = React.useState(0);
  
  const form = useForm<CreateOfferValues>({
    resolver: zodResolver(createOfferSchema),
    defaultValues: {
      collateralAssets: [],
      maxLtvBps: 6500,
      ltBps: 8000,
      rateModel: "Linear",
      capacity: 100000,
    },
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof CreateOfferValues)[] = [];
    if (currentStep === 0) {
        fieldsToValidate = ['collateralAssets', 'borrowAsset'];
    } else if (currentStep === 1) {
        fieldsToValidate = ['maxLtvBps', 'ltBps', 'rateModel', 'capacity'];
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
        setCurrentStep(s => s + 1);
    }
  };

  const prevStep = () => setCurrentStep(s => s - 1);

  const onSubmit = (values: CreateOfferValues) => {
    const newOfferData = {
        ...values,
        collateralAssets: values.collateralAssets.map(symbol => ({ symbol })),
        borrowAsset: { symbol: values.borrowAsset },
    };
    onCreateOffer(newOfferData);
    onOpenChange(false);
    form.reset();
    setCurrentStep(0);
  };
  
  const watchedValues = form.watch();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Create a New Offer</DialogTitle>
          <DialogDescription>
            Follow the steps to configure and launch your lending offer.
          </DialogDescription>
        </DialogHeader>

        <div className="my-4">
            <ol className="flex items-center w-full">
                {STEPS.map((step, index) => (
                    <li key={step.id} className={`flex w-full items-center ${index < STEPS.length - 1 ? "after:content-[''] after:w-full after:h-1 after:border-b after:border-4 after:inline-block" : ""} ${index <= currentStep ? 'after:border-primary' : 'after:border-border'}`}>
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full lg:h-12 lg:w-12 shrink-0 ${index <= currentStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                            <step.icon className="w-5 h-5" />
                        </div>
                    </li>
                ))}
            </ol>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            {currentStep === 0 && (
                <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="collateralAssets"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Accepted Collateral</FormLabel>
                            <Select onValueChange={(val) => field.onChange([...field.value, val])}>
                                <SelectTrigger>
                                <SelectValue placeholder="Select collateral assets" />
                                </SelectTrigger>
                                <SelectContent>
                                    {allAssets.map(asset => (
                                        <SelectItem key={asset} value={asset} disabled={field.value.includes(asset)}>
                                            {asset}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <div className="flex flex-wrap gap-2 pt-2">
                                {field.value.map(asset => (
                                    <Badge key={asset} variant="secondary" className="cursor-pointer" onClick={() => field.onChange(field.value.filter(v => v !== asset))}>
                                        {asset} &times;
                                    </Badge>
                                ))}
                            </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="borrowAsset"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Borrow Asset</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select asset to lend" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                {allAssets.map(asset => (
                                    <SelectItem key={asset} value={asset} disabled={watchedValues.collateralAssets?.includes(asset)}>
                                        {asset}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
            )}
            
            {currentStep === 1 && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="capacity" render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel>Total Capacity</FormLabel>
                            <FormControl><Input type="number" placeholder="e.g., 100000" {...field} /></FormControl>
                            <FormDescription>The total amount of borrow asset you want to lend.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="maxLtvBps" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Max. LTV (%)</FormLabel>
                            <FormControl><Input type="number" placeholder="e.g., 65" {...field} onChange={e => field.onChange(e.target.valueAsNumber * 100)} value={field.value / 100} /></FormControl>
                            <FormDescription>Max loan-to-value ratio.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="ltBps" render={({ field }) => (
                        <FormItem>
                            <FormLabel>Liq. Threshold (%)</FormLabel>
                            <FormControl><Input type="number" placeholder="e.g., 80" {...field} onChange={e => field.onChange(e.target.valueAsNumber * 100)} value={field.value / 100} /></FormControl>
                            <FormDescription>Point of liquidation.</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )} />
                     <FormField control={form.control} name="rateModel" render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel>Interest Rate Model</FormLabel>
                            <FormControl><Input placeholder="e.g., Linear, Kinked" {...field} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
            )}

            {currentStep === 2 && (
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Review Your Offer</h3>
                    <Card>
                        <CardContent className="p-4 space-y-2 text-sm">
                            <div className="flex justify-between"><span className="text-muted-foreground">Collateral:</span> <span className="font-mono">{watchedValues.collateralAssets?.join(', ')}</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Borrow Asset:</span> <span className="font-mono">{watchedValues.borrowAsset}</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Capacity:</span> <span className="font-mono">{watchedValues.capacity?.toLocaleString()} {watchedValues.borrowAsset}</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Max LTV:</span> <span className="font-mono">{watchedValues.maxLtvBps ? (watchedValues.maxLtvBps / 100).toFixed(2) : 0}%</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Liq. Threshold:</span> <span className="font-mono">{watchedValues.ltBps ? (watchedValues.ltBps / 100).toFixed(2) : 0}%</span></div>
                            <div className="flex justify-between"><span className="text-muted-foreground">Rate Model:</span> <span className="font-mono">{watchedValues.rateModel}</span></div>
                        </CardContent>
                    </Card>
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertTitle>On-chain Transaction</AlertTitle>
                      <AlertDescription>
                        Submitting this offer will require an on-chain transaction. Estimated fees will be displayed in your wallet.
                      </AlertDescription>
                    </Alert>
                </div>
            )}

            <DialogFooter className="pt-4">
                {currentStep > 0 && <Button type="button" variant="outline" onClick={prevStep}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>}
                {currentStep < STEPS.length - 1 && <Button type="button" onClick={nextStep}>Next <ArrowRight className="ml-2 h-4 w-4" /></Button>}
                {currentStep === STEPS.length - 1 && <Button type="submit">Create Offer</Button>}
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
