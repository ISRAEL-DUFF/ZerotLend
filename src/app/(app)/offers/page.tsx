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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { offers } from "@/lib/data";
import { ArrowRight, PlusCircle } from "lucide-react";
import { AssetIcon } from "@/components/icons/asset-icons";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";

export default function OffersPage() {
  const assetOptions = [...new Set(offers.flatMap(o => o.collateralAssets.map(a => a.symbol)))];

  return (
    <div className="flex flex-col gap-6">
       <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Offers</h1>
                <p className="text-muted-foreground">Browse active offers or create your own.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Offer
            </Button>
        </div>

      <Card>
        <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle>Active Offers</CardTitle>
                <div className="flex gap-2">
                    <Input placeholder="Filter by asset..." className="w-full sm:w-48" />
                    <Select>
                        <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Sort by..." />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="capacity">Capacity</SelectItem>
                        <SelectItem value="ltv">LTV</SelectItem>
                        <SelectItem value="rate">Rate</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Assets</TableHead>
                <TableHead>Lender</TableHead>
                <TableHead className="text-center">Max LTV</TableHead>
                <TableHead className="text-right">Capacity</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {offers.map((offer) => (
                <TableRow key={offer.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center">
                            {offer.collateralAssets.map(asset => (
                                <AssetIcon key={asset.symbol} asset={asset.symbol} className="h-6 w-6 -mr-2 rounded-full border-2 border-card" />
                            ))}
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <AssetIcon asset={offer.borrowAsset.symbol} className="h-6 w-6 rounded-full border-2 border-card" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-mono text-sm">{offer.lender}</div>
                  </TableCell>
                  <TableCell className="text-center font-mono">{(offer.maxLtvBps / 100).toFixed(2)}%</TableCell>
                  <TableCell className="text-right">
                    <div className="flex flex-col items-end">
                      <span className="font-mono">{offer.availableCapacity.toLocaleString()} / {offer.capacity.toLocaleString()}</span>
                      <Progress value={(offer.availableCapacity / offer.capacity) * 100} className="h-1 w-24 mt-1" />
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={
                        offer.status === 'Active' ? 'secondary' :
                        offer.status === 'Paused' ? 'outline' :
                        'destructive'
                    }>{offer.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">Accept</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
