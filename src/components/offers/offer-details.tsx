"use client";

import * as React from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Offer } from "@/lib/data";
import { AssetIcon } from "@/components/icons/asset-icons";
import { ArrowRight, ShieldCheck, BarChart, FileText, User, Gauge, Info, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { LoanSuccess } from "./loan-success";
import { Label } from "@/components/ui/label";

type FlowStep = 'details' | 'configure' | 'success';

type OfferDetailsProps = {
  offer: Offer;
};

const DetailRow = ({ label, value, children }: {label: string, value?: string | React.ReactNode, children?: React.ReactNode}) => (
    <div className="flex justify-between items-center text-sm">
        <span className="text-muted-foreground">{label}</span>
        {value && <span className="font-medium">{value}</span>}
        {children}
    </div>
);

export function OfferDetails({ offer }: OfferDetailsProps) {
  const [step, setStep] = React.useState<FlowStep>('details');
  const [borrowAmount, setBorrowAmount] = React.useState(Math.min(1000, offer.availableCapacity));
  
  // Fake data for now
  const collateralRequired = borrowAmount / 15; // Assuming some oracle price
  const ltv = (borrowAmount / (collateralRequired * 20)) * 100; // Fake price for LTV calc
  const newLoanId = `LN-${Math.floor(Math.random() * 1000)}`;

  const handleAccept = () => {
    setStep('configure');
  }

  const handleConfirm = () => {
    // Here you would call `acceptOffer(offerId, ...)`
    setStep('success');
  }
  
  const handleBack = () => {
    setStep('details');
  }

  const renderContent = () => {
    switch(step) {
      case 'success':
        return <LoanSuccess loanId={newLoanId} collateralAsset={offer.collateralAssets[0].symbol} depositAddress="bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" />;
      case 'configure':
        return (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <h3 className="font-semibold text-lg">Configure Your Loan</h3>
                <Card>
                    <CardContent className="p-4 space-y-4">
                         <div className="space-y-2">
                            <Label htmlFor="borrow-amount">Borrow Amount ({offer.borrowAsset.symbol})</Label>
                            <Input id="borrow-amount" type="number" value={borrowAmount} onChange={(e) => setBorrowAmount(Number(e.target.value))} />
                         </div>
                         <Slider
                            value={[borrowAmount]}
                            onValueChange={(value) => setBorrowAmount(value[0])}
                            max={offer.availableCapacity}
                            step={1}
                         />
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-4 space-y-2 text-sm">
                        <DetailRow label="Required Collateral" value={`${collateralRequired.toFixed(4)} ${offer.collateralAssets[0].symbol}`} />
                        <DetailRow label="Effective LTV" value={`${ltv.toFixed(2)}%`} />
                        <DetailRow label="Max LTV" value={`${(offer.maxLtvBps / 100).toFixed(2)}%`} />
                        <DetailRow label="Interest Rate" value={offer.rateModel} />
                    </CardContent>
                </Card>
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>On-chain Transaction</AlertTitle>
                  <AlertDescription>
                    Confirming this loan will execute an on-chain transaction to lock your funds.
                  </AlertDescription>
                </Alert>
            </div>
            <Separator />
            <div className="p-4 grid grid-cols-2 gap-4">
                <Button variant="outline" onClick={handleBack}><ArrowLeft className="mr-2" /> Back</Button>
                <Button onClick={handleConfirm} disabled={ltv > (offer.maxLtvBps / 100)}>Confirm Loan</Button>
            </div>
          </>
        );
      case 'details':
      default:
        return (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="space-y-2">
                    <h4 className="font-medium text-base flex items-center gap-2"><FileText className="h-4 w-4" /> Terms</h4>
                    <Card className="bg-muted/50">
                        <CardContent className="p-4 space-y-2">
                            <DetailRow label="Max LTV" value={`${(offer.maxLtvBps / 100).toFixed(2)}%`} />
                            <DetailRow label="Liquidation Threshold" value={`${(offer.ltBps / 100).toFixed(2)}%`} />
                            <DetailRow label="Interest Rate Model" value={offer.rateModel} />
                        </CardContent>
                    </Card>
                </div>
                
                <div className="space-y-2">
                    <h4 className="font-medium text-base flex items-center gap-2"><Gauge className="h-4 w-4" /> Capacity</h4>
                    <Card className="bg-muted/50">
                        <CardContent className="p-4 space-y-2">
                            <DetailRow label="Total Capacity" value={`${offer.capacity.toLocaleString()} ${offer.borrowAsset.symbol}`} />
                            <DetailRow label="Available" value={`${offer.availableCapacity.toLocaleString()} ${offer.borrowAsset.symbol}`} />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-2">
                    <h4 className="font-medium text-base flex items-center gap-2"><User className="h-4 w-4" /> Lender</h4>
                    <Card className="bg-muted/50">
                        <CardContent className="p-4 space-y-2">
                            <DetailRow label="Address" value={offer.lender} />
                            <DetailRow label="Reputation" value="Good" />
                        </CardContent>
                    </Card>
                </div>
            </div>
            
            <Separator />
            
            <div className="p-4 grid grid-cols-2 gap-4">
                <Button variant="outline"><BarChart className="mr-2" /> Simulate</Button>
                <Button onClick={handleAccept}>Accept Offer</Button>
            </div>
          </>
        );
    }
  }


  return (
    <div className="flex flex-col h-full">
        <div className="p-6">
            <div className="flex items-center gap-4">
                <div className="flex items-center">
                    {offer.collateralAssets.map((asset) => (
                        <AssetIcon key={asset.symbol} asset={asset.symbol} className="h-8 w-8 -mr-2 rounded-full border-2 border-background" />
                    ))}
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
                <AssetIcon asset={offer.borrowAsset.symbol} className="h-8 w-8 rounded-full border-2 border-background" />
                 <div className="flex flex-col">
                    <span className="font-semibold text-lg">
                        {offer.collateralAssets.map(a => a.symbol).join(', ')} / {offer.borrowAsset.symbol}
                    </span>
                    <Badge variant={
                        offer.status === "Active" ? "secondary" : 
                        offer.status === "Paused" ? "outline" : "destructive"
                    } className="w-fit">{offer.status}</Badge>
                </div>
            </div>
        </div>

        <Separator />
        
        {renderContent()}
    </div>
  );
}
