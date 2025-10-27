"use client";

import * as React from "react";
import {
  Card,
  CardContent,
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
import { offers as allOffers, type Offer } from "@/lib/data";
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
import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet";
import { OfferDetails } from "@/components/offers/offer-details";
import { CreateOfferDialog } from "@/components/offers/create-offer-dialog";

type SortKey = 'capacity' | 'ltv' | 'rate';

export default function OffersPage() {
  const [offers, setOffers] = React.useState<Offer[]>(allOffers);
  const [selectedOffer, setSelectedOffer] = React.useState<Offer | null>(null);
  const [filter, setFilter] = React.useState('');
  const [sortKey, setSortKey] = React.useState<SortKey | ''>('');
  const [isCreateOfferOpen, setCreateOfferOpen] = React.useState(false);


  React.useEffect(() => {
    let filtered = allOffers.filter(offer =>
        offer.collateralAssets.some(asset => asset.symbol.toLowerCase().includes(filter.toLowerCase())) ||
        offer.borrowAsset.symbol.toLowerCase().includes(filter.toLowerCase())
    );

    if (sortKey) {
        filtered.sort((a, b) => {
            switch(sortKey) {
                case 'capacity':
                    return b.capacity - a.capacity;
                case 'ltv':
                    return b.maxLtvBps - a.maxLtvBps;
                case 'rate':
                    // Placeholder for rate sorting
                    return 0;
                default:
                    return 0;
            }
        });
    }

    setOffers(filtered);
  }, [filter, sortKey]);
  
  const handleCreateOffer = (newOffer: Omit<Offer, 'id' | 'availableCapacity' | 'status' | 'lender'>) => {
    const createdOffer: Offer = {
        ...newOffer,
        id: `OFF-${Date.now()}`,
        availableCapacity: newOffer.capacity,
        status: 'Active',
        lender: '0xCurrentUser...'
    };
    setOffers(prev => [createdOffer, ...prev]);
    allOffers.unshift(createdOffer);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Offers</h1>
          <p className="text-muted-foreground">
            Browse active offers or create your own.
          </p>
        </div>
        <Button onClick={() => setCreateOfferOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Offer
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle>Active Offers</CardTitle>
            <div className="flex gap-2">
              <Input 
                placeholder="Filter by asset..." 
                className="w-full sm:w-48"
                value={filter}
                onChange={e => setFilter(e.target.value)}
              />
              <Select value={sortKey} onValueChange={(value) => setSortKey(value as SortKey)}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Sort by..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="capacity">Capacity</SelectItem>
                  <SelectItem value="ltv">Max LTV</SelectItem>
                  <SelectItem value="rate">Interest Rate</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {offers.length > 0 ? (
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
                  <TableRow key={offer.id} onClick={() => setSelectedOffer(offer)} className="cursor-pointer">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          {offer.collateralAssets.map((asset) => (
                            <AssetIcon
                              key={asset.symbol}
                              asset={asset.symbol}
                              className="h-6 w-6 -mr-2 rounded-full border-2 border-card"
                            />
                          ))}
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                        <AssetIcon
                          asset={offer.borrowAsset.symbol}
                          className="h-6 w-6 rounded-full border-2 border-card"
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-mono text-sm">{offer.lender}</div>
                    </TableCell>
                    <TableCell className="text-center font-mono">
                      {(offer.maxLtvBps / 100).toFixed(2)}%
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex flex-col items-end">
                        <span className="font-mono">
                          {offer.availableCapacity.toLocaleString()} /{" "}
                          {offer.capacity.toLocaleString()}
                        </span>
                        <Progress
                          value={
                            (offer.availableCapacity / offer.capacity) * 100
                          }
                          className="h-1 w-24 mt-1"
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant={
                          offer.status === "Active"
                            ? "secondary"
                            : offer.status === "Paused"
                            ? "outline"
                            : "destructive"
                        }
                      >
                        {offer.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedOffer(offer)}}>
                        Accept
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
             <div className="flex flex-col items-center justify-center gap-4 text-center h-96 border-2 border-dashed rounded-lg">
                <div className="rounded-full border bg-secondary p-4">
                    <ArrowRightLeft className="h-12 w-12 text-muted-foreground"/>
                </div>
                <h3 className="text-xl font-semibold">No Offers Available</h3>
                <p className="text-muted-foreground">There are currently no active offers. Be the first to create one!</p>
                <Button onClick={() => setCreateOfferOpen(true)}>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Create Offer
                </Button>
            </div>
          )}
        </CardContent>
      </Card>
      
      <Sheet open={!!selectedOffer} onOpenChange={(isOpen) => !isOpen && setSelectedOffer(null)}>
        <SheetContent className="sm:max-w-lg p-0">
          {selectedOffer && <OfferDetails offer={selectedOffer} />}
        </SheetContent>
      </Sheet>

      <CreateOfferDialog 
        open={isCreateOfferOpen} 
        onOpenChange={setCreateOfferOpen}
        onCreateOffer={handleCreateOffer}
      />
    </div>
  );
}
