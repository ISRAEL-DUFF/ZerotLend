
"use client";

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
import { riskParameters } from "@/lib/data";
import { Edit, ShieldCheck } from "lucide-react";
import { AssetIcon } from "@/components/icons/asset-icons";
import { LiquidationSimulator } from "@/components/risk/liquidation-simulator";

export default function RiskPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Risk & Governance</h1>
                <p className="text-muted-foreground">View and manage protocol-wide risk parameters.</p>
            </div>
            <Button variant="outline">
                <ShieldCheck className="mr-2 h-4 w-4" />
                Propose Change
            </Button>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>Liquidation Simulator</CardTitle>
          <CardDescription>
            Simulate price movements to understand how your Health Factor is affected and identify potential liquidation points.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LiquidationSimulator />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Risk Parameters</CardTitle>
          <CardDescription>
            These parameters define the risk profile for each asset in the protocol.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Chain</TableHead>
                <TableHead>Oracle</TableHead>
                <TableHead className="text-right">LTV</TableHead>
                <TableHead className="text-right">Liq. Threshold</TableHead>
                <TableHead className="text-right">Liq. Bonus</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {riskParameters.map((param) => (
                <TableRow key={param.asset.symbol}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <AssetIcon asset={param.asset.symbol} className="h-6 w-6" />
                      <span className="font-medium">{param.asset.symbol}</span>
                    </div>
                  </TableCell>
                  <TableCell>{param.chain}</TableCell>
                  <TableCell>{param.oracle}</TableCell>
                  <TableCell className="text-right font-mono">{(param.ltv * 100).toFixed(2)}%</TableCell>
                  <TableCell className="text-right font-mono">{(param.liquidationThreshold * 100).toFixed(2)}%</TableCell>
                  <TableCell className="text-right font-mono">{(param.liquidationBonus * 100).toFixed(2)}%</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={param.status === 'Active' ? 'secondary' : 'destructive'}>
                      {param.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                    </Button>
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
