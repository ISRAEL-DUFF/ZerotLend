
"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2 } from "lucide-react";

interface DepositTrackerProps {
    status: 'waiting' | 'pending' | 'confirmed' | 'registered';
    onStatusChange: (status: 'waiting' | 'pending' | 'confirmed' | 'registered') => void;
}

const MIN_CONFIRMATIONS = 6;

export function DepositTracker({ status, onStatusChange }: DepositTrackerProps) {
    const [confirmations, setConfirmations] = React.useState(0);

    React.useEffect(() => {
        if (status !== 'waiting') return;
        
        // Simulate waiting for deposit
        const waitTimeout = setTimeout(() => {
            onStatusChange('pending');
        }, 5000); // Wait 5s before deposit is "detected"

        return () => clearTimeout(waitTimeout);
    }, [status, onStatusChange]);

    React.useEffect(() => {
        if (status !== 'pending' || confirmations >= MIN_CONFIRMATIONS) return;

        // Simulate confirmations
        const interval = setInterval(() => {
            setConfirmations(c => {
                const newConfirmations = c + 1;
                if (newConfirmations >= MIN_CONFIRMATIONS) {
                    clearInterval(interval);
                    onStatusChange('confirmed');
                }
                return newConfirmations;
            });
        }, 3000); // New confirmation every 3 seconds

        return () => clearInterval(interval);
    }, [status, confirmations, onStatusChange]);

    if (status === 'waiting') {
        return (
            <Alert>
                <Loader2 className="h-4 w-4 animate-spin" />
                <AlertTitle>Waiting for deposit...</AlertTitle>
                <AlertDescription>
                    The system is monitoring the blockchain for your transaction.
                </AlertDescription>
            </Alert>
        );
    }
    
    if (status === 'pending' || status === 'confirmed') {
        return (
            <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Confirmations</span>
                    <span className="font-mono">{confirmations} / {MIN_CONFIRMATIONS}</span>
                </div>
                <Progress value={(confirmations / MIN_CONFIRMATIONS) * 100} className="h-2" />
                <p className="text-xs text-muted-foreground">
                    {status === 'pending' 
                        ? "Deposit detected. Waiting for sufficient confirmations."
                        : "Minimum confirmations reached. You can now register the deposit on Sui."
                    }
                </p>
            </div>
        );
    }


    return null;
}
