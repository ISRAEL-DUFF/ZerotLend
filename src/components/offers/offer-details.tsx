import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Offer } from "@/lib/data";
import { AssetIcon } from "@/components/icons/asset-icons";
import { ArrowRight, ShieldCheck, BarChart, FileText, User, Gauge } from "lucide-react";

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
            <Button>Accept Offer</Button>
        </div>
    </div>
  );
}
