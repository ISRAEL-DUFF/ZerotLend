"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, Copy, ExternalLink } from "lucide-react";
import { QRCode } from "@/components/qr-code";

interface LoanSuccessProps {
    loanId: string;
    collateralAsset: string;
    depositAddress: string;
}

export function LoanSuccess({ loanId, collateralAsset, depositAddress }: LoanSuccessProps) {
    const { toast } = useToast();

    const handleCopy = () => {
        navigator.clipboard.writeText(depositAddress);
        toast({
            title: "Copied to clipboard!",
            description: "The deposit address has been copied.",
        });
    };

    return (
        <div className="flex flex-col items-center justify-center h-full p-6 text-center space-y-4">
            <CheckCircle className="w-16 h-16 text-green-500" />
            <h2 className="text-2xl font-bold">Loan Created!</h2>
            <p className="text-muted-foreground">
                Your loan <span className="font-mono text-foreground">{loanId}</span> has been successfully created. Please deposit your collateral to activate it.
            </p>

            <Card className="w-full text-left">
                <CardContent className="p-4 space-y-4">
                    <div className="space-y-1">
                        <h4 className="font-semibold">Deposit {collateralAsset}</h4>
                        <p className="text-xs text-muted-foreground">Scan the QR code or copy the address below to deposit your collateral.</p>
                    </div>
                    <div className="flex items-center justify-center bg-white p-2 rounded-md">
                        <QRCode value={depositAddress} size={128} />
                    </div>
                    <div className="flex items-center gap-2">
                        <p className="font-mono text-sm truncate bg-muted p-2 rounded-md flex-1">
                            {depositAddress}
                        </p>
                        <Button variant="ghost" size="icon" onClick={handleCopy}>
                            <Copy className="w-4 h-4" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="w-full flex gap-2">
                <Button variant="outline" className="w-full">
                    <ExternalLink className="mr-2" />
                    View on Explorer
                </Button>
            </div>
        </div>
    );
}
