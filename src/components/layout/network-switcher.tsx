"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const networks = [
    { value: 'sui_testnet', label: 'Sui Testnet', group: 'Sui' },
    { value: 'sui_mainnet', label: 'Sui Mainnet', group: 'Sui' },
    { value: 'btc_testnet', label: 'BTC Testnet', group: 'Bitcoin' },
    { value: 'btc_mainnet', label: 'BTC Mainnet', group: 'Bitcoin' },
    { value: 'eth_sepolia', label: 'ETH Sepolia', group: 'Ethereum' },
    { value: 'eth_mainnet', label: 'ETH Mainnet', group: 'Ethereum' },
]

const networkGroups = networks.reduce((acc, network) => {
    if (!acc[network.group]) {
        acc[network.group] = [];
    }
    acc[network.group].push(network);
    return acc;
}, {} as Record<string, typeof networks>);


export function NetworkSwitcher() {
  const [selectedNetwork, setSelectedNetwork] = React.useState('sui_testnet');

  const isTestnet = selectedNetwork.includes('testnet') || selectedNetwork.includes('sepolia');

  return (
    <div className="flex items-center gap-2">
        <Select value={selectedNetwork} onValueChange={setSelectedNetwork}>
            <SelectTrigger className="w-auto min-w-[150px] gap-2">
                {isTestnet && <Badge variant="outline" className="border-yellow-400/50 text-yellow-400 hidden sm:inline-flex">Testnet</Badge>}
                <SelectValue placeholder="Select network" />
            </SelectTrigger>
            <SelectContent>
                {Object.entries(networkGroups).map(([group, groupNetworks]) => (
                    <SelectGroup key={group}>
                        <SelectLabel>{group}</SelectLabel>
                        {groupNetworks.map(network => (
                            <SelectItem key={network.value} value={network.value}>
                                {network.label}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                ))}
            </SelectContent>
        </Select>
    </div>
  );
}
