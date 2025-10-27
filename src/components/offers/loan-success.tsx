
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Copy, ExternalLink, LoaderCircle, Check } from "lucide-react";
import { QRCode } from "@/components/qr-code";
import { DepositTracker } from "./deposit-tracker";

interface LoanSuccessProps {
    loanId: string;
    collateralAsset: string;
    depositAddress: string;
}

export function LoanSuccess({ loanId, collateralAsset, depositAddress }: LoanSuccessProps) {
    const { toast } = useToast();
    const [depositStatus, setDepositStatus] = React.useState<'waiting' | 'pending' | 'confirmed' | 'registered'>('waiting');

    const handleCopy = () => {
        navigator.clipboard.writeText(depositAddress);
        toast({
            title: "Copied to clipboard!",
            description: "The deposit address has been copied.",
        });
    };
    
    const handleRegister = () => {
        setDepositStatus('registered');
        toast({
            title: "Registration Successful!",
            description: "Your collateral has been registered on Sui.",
        });
    }

    const renderHeader = () => {
        if (depositStatus === 'registered') {
            return (
                <>
                    <CheckCircle className="w-16 h-16 text-green-500" />
                    <h2 className="text-2xl font-bold">Collateral Locked!</h2>
                    <p className="text-muted-foreground">
                        Your loan <span className="font-mono text-foreground">{loanId}</span> is now active.
                    </p>
                </>
            );
        }
        return (
            <>
                <CheckCircle className="w-16 h-16 text-green-500" />
                <h2 className="text-2xl font-bold">Loan Created!</h2>
                <p className="text-muted-foreground">
                    Your loan <span className="font-mono text-foreground">{loanId}</span> is ready. Please deposit your collateral to activate it.
                </p>
            </>
        );
    }


    return (
        <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-4">
            {renderHeader()}

            {depositStatus !== 'registered' ? (
                <Card className="w-full text-left">
                    <CardContent className="p-4 space-y-4">
                        <div className="space-y-1">
                            <h4 className="font-semibold">Deposit {collateralAsset}</h4>
                            <p className="text-xs text-muted-foreground">Scan the QR code or copy the address below to deposit your collateral.</p>
                        </div>
                        {depositStatus === 'waiting' && (
                             <div className="flex items-center justify-center bg-white p-2 rounded-md">
                                <QRCode value={depositAddress} size={128} />
                            </div>
                        )}
                       
                        <div className="flex items-center gap-2">
                            <p className="font-mono text-sm truncate bg-muted p-2 rounded-md flex-1">
                                {depositAddress}
                            </p>
                            <Button variant="ghost" size="icon" onClick={handleCopy}>
                                <Copy className="w-4 h-4" />
                            </Button>
                        </div>

                        <DepositTracker 
                            status={depositStatus}
                            onStatusChange={setDepositStatus}
                        />

                    </CardContent>
                </Card>
            ) : (
                <Card className="w-full text-left">
                    <CardContent className="p-4 space-y-2">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">Status</span>
                            <span className="flex items-center gap-2 font-medium text-green-600"><Check className="h-4 w-4" /> Active</span>
                        </div>
                         <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">Collateral</span>
                            <span className="font-mono">0.025 BTC</span>
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="w-full flex gap-2">
                {depositStatus === 'confirmed' && (
                     <Button className="w-full" onClick={handleRegister}>
                        <LoaderCircle className="mr-2 animate-spin" />
                        Register on Sui
                    </Button>
                )}
                {depositStatus === 'registered' && (
                    <>
                        <Button variant="secondary" className="w-full">
                            View Loan
                        </Button>
                        <Button variant="outline" className="w-full">
                            <ExternalLink className="mr-2" />
                            View on Explorer
                        </Button>
                    </>
                )}
            </div>
        </div>
    );
}
