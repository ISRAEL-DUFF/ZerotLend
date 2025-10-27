
"use client";

import * as React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ReferenceArea,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { riskParameters } from "@/lib/data";
import { cn } from "@/lib/utils";

const assets = riskParameters.map((p) => p.asset.symbol);

export function LiquidationSimulator() {
  const [collateralAsset, setCollateralAsset] = React.useState("BTC");
  const [debtAsset, setDebtAsset] = React.useState("SUI");

  const [collateralAmount, setCollateralAmount] = React.useState(1);
  const [debtAmount, setDebtAmount] = React.useState(20000);

  const [collateralPrice, setCollateralPrice] = React.useState(60000);
  const [debtPrice, setDebtPrice] = React.useState(1);

  const collateralParams = riskParameters.find(p => p.asset.symbol === collateralAsset);
  const liquidationThreshold = collateralParams?.liquidationThreshold ?? 0.8;

  const chartData = React.useMemo(() => {
    const data = [];
    const debtValue = debtAmount * debtPrice;

    for (let i = 0; i <= 100; i++) {
      const pricePercentage = 0.5 + (i / 100) * 1; // From 50% to 150% of current price
      const simulatedCollateralPrice = collateralPrice * pricePercentage;
      const collateralValue = collateralAmount * simulatedCollateralPrice;
      const hf = debtValue > 0 ? (collateralValue * liquidationThreshold) / debtValue : Infinity;
      
      data.push({
        price: simulatedCollateralPrice,
        hf: isFinite(hf) ? hf : 5, // Cap HF for display
      });
    }
    return data;
  }, [collateralAmount, debtAmount, collateralPrice, debtPrice, liquidationThreshold]);
  
  const currentHf = (collateralAmount * collateralPrice * liquidationThreshold) / (debtAmount * debtPrice);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Loan Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Collateral</Label>
                <Select value={collateralAsset} onValueChange={setCollateralAsset}>
                  <SelectTrigger><SelectValue/></SelectTrigger>
                  <SelectContent>
                    {assets.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Input type="number" value={collateralAmount} onChange={(e) => setCollateralAmount(Number(e.target.value))} placeholder="Amount" />
              </div>
               <div className="space-y-2">
                <Label>Debt</Label>
                <Select value={debtAsset} onValueChange={setDebtAsset}>
                  <SelectTrigger><SelectValue/></SelectTrigger>
                  <SelectContent>
                    {assets.filter(a => a !== collateralAsset).map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Input type="number" value={debtAmount} onChange={(e) => setDebtAmount(Number(e.target.value))} placeholder="Amount" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Price Simulation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="collateral-price">{collateralAsset} Price: ${collateralPrice.toLocaleString()}</Label>
              <Slider
                id="collateral-price"
                min={30000}
                max={90000}
                step={100}
                value={[collateralPrice]}
                onValueChange={(vals) => setCollateralPrice(vals[0])}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="debt-price">{debtAsset} Price: ${debtPrice.toLocaleString()}</Label>
              <Slider
                id="debt-price"
                min={0.1}
                max={5}
                step={0.1}
                value={[debtPrice]}
                onValueChange={(vals) => setDebtPrice(vals[0])}
                disabled={debtAsset === 'USDC' || debtAsset === 'USDT'}
              />
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
         <Card>
            <CardHeader>
                <CardTitle>Health Factor vs. Price</CardTitle>
                <CardDescription>
                    Current Health Factor: <span className={cn(
                        "font-bold",
                        currentHf >= 1.25 ? 'text-green-500' :
                        currentHf >= 1.0 ? 'text-yellow-500' :
                        'text-red-500'
                    )}>{isFinite(currentHf) ? currentHf.toFixed(2): 'N/A'}</span>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[400px] w-full">
                    <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis 
                            dataKey="price" 
                            type="number" 
                            domain={['dataMin', 'dataMax']} 
                            tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                            label={{ value: `${collateralAsset} Price`, position: 'insideBottom', offset: -5 }}
                        />
                        <YAxis domain={[0, 3]} label={{ value: 'Health Factor', angle: -90, position: 'insideLeft' }} />
                        <Tooltip
                            content={({ active, payload, label }) => {
                            if (active && payload && payload.length) {
                                return (
                                <div className="rounded-lg border bg-background p-2 shadow-sm">
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="flex flex-col">
                                            <span className="text-[0.70rem] uppercase text-muted-foreground">HF</span>
                                            <span className="font-bold text-muted-foreground">{payload[0].value.toFixed(2)}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[0.70rem] uppercase text-muted-foreground">Price</span>
                                            <span className="font-bold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(label)}</span>
                                        </div>
                                    </div>
                                </div>
                                );
                            }
                            return null;
                            }}
                        />
                        <Legend />
                        <ReferenceArea y1={0} y2={1.0} fill="hsl(var(--destructive) / 0.1)" />
                        <ReferenceArea y1={1.0} y2={1.25} fill="hsl(var(--primary) / 0.1)" />
                        <ReferenceLine y={1.0} stroke="hsl(var(--destructive))" strokeDasharray="3 3" />
                        <Line type="monotone" dataKey="hf" stroke="hsl(var(--primary))" dot={false} name="Health Factor" />
                        <ReferenceLine x={collateralPrice} stroke="hsl(var(--accent))" strokeWidth={2} />
                    </LineChart>
                </div>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
