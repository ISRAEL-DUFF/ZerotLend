export type Loan = {
  id: string;
  role: 'Borrower' | 'Lender';
  hfBps: number;
  debtAsset: { symbol: string; amount: number };
  collateralAsset: { symbol: string; amount: number };
  state: 'Active' | 'Pending Liquidation' | 'Repaid' | 'Closed';
  updatedAt: string;
  interest: number;
};

export const loans: Loan[] = [
  {
    id: 'LN-001',
    role: 'Borrower',
    hfBps: 12000, // HF 1.2
    debtAsset: { symbol: 'SUI', amount: 5000 },
    collateralAsset: { symbol: 'BTC', amount: 0.25 },
    state: 'Active',
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    interest: 12.5,
  },
  {
    id: 'LN-002',
    role: 'Borrower',
    hfBps: 8500, // HF 0.85
    debtAsset: { symbol: 'USDC', amount: 20000 },
    collateralAsset: { symbol: 'ETH', amount: 10 },
    state: 'Pending Liquidation',
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    interest: 25.1,
  },
  {
    id: 'LN-003',
    role: 'Lender',
    hfBps: 35000,
    debtAsset: { symbol: 'USDT', amount: 10000 },
    collateralAsset: { symbol: 'SOL', amount: 200 },
    state: 'Active',
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    interest: 42.8,
  },
  {
    id: 'LN-004',
    role: 'Borrower',
    hfBps: 0,
    debtAsset: { symbol: 'SUI', amount: 0 },
    collateralAsset: { symbol: 'BNB', amount: 10 },
    state: 'Repaid',
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    interest: 5.2,
  },
   {
    id: 'LN-005',
    role: 'Borrower',
    hfBps: 9500, // HF 0.95
    debtAsset: { symbol: 'USDT', amount: 50000 },
    collateralAsset: { symbol: 'BTC', amount: 1 },
    state: 'Active',
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    interest: 18.3,
  },
   {
    id: 'LN-006',
    role: 'Lender',
    hfBps: 9900, // HF 0.99
    debtAsset: { symbol: 'SUI', amount: 15000 },
    collateralAsset: { symbol: 'ETH', amount: 5 },
    state: 'Active',
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    interest: 22.0,
  },
   {
    id: 'LN-007',
    role: 'Borrower',
    hfBps: 7000, // HF 0.70
    debtAsset: { symbol: 'USDC', amount: 7000 },
    collateralAsset: { symbol: 'SOL', amount: 100 },
    state: 'Pending Liquidation',
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    interest: 31.5,
  }
];

export type Offer = {
    id: string;
    collateralAssets: { symbol: string }[];
    borrowAsset: { symbol: string };
    maxLtvBps: number;
    ltBps: number;
    rateModel: string;
    capacity: number;
    availableCapacity: number;
    status: 'Active' | 'Paused' | 'Exhausted' | 'Cancelled';
    lender: string;
}

export const offers: Offer[] = [
    {
        id: 'OFF-001',
        collateralAssets: [{ symbol: 'BTC' }],
        borrowAsset: { symbol: 'SUI' },
        maxLtvBps: 6500,
        ltBps: 8000,
        rateModel: 'Linear',
        capacity: 100000,
        availableCapacity: 45000,
        status: 'Active',
        lender: '0xLenderA...'
    },
    {
        id: 'OFF-002',
        collateralAssets: [{ symbol: 'ETH' }],
        borrowAsset: { symbol: 'USDC' },
        maxLtvBps: 8000,
        ltBps: 9000,
        rateModel: 'Kinked',
        capacity: 250000,
        availableCapacity: 250000,
        status: 'Active',
        lender: '0xLenderB...'
    },
    {
        id: 'OFF-003',
        collateralAssets: [{ symbol: 'SOL' }],
        borrowAsset: { symbol: 'SUI' },
        maxLtvBps: 5000,
        ltBps: 6500,
        rateModel: 'Linear',
        capacity: 50000,
        availableCapacity: 10000,
        status: 'Paused',
        lender: '0xLenderA...'
    },
    {
        id: 'OFF-004',
        collateralAssets: [{ symbol: 'BTC' }],
        borrowAsset: { symbol: 'ETH' },
        maxLtvBps: 7000,
        ltBps: 8500,
        rateModel: 'Linear',
        capacity: 500000,
        availableCapacity: 0,
        status: 'Exhausted',
        lender: '0xLenderC...'
    },
    {
        id: 'OFF-005',
        collateralAssets: [{ symbol: 'BNB' }],
        borrowAsset: { symbol: 'USDT' },
        maxLtvBps: 6000,
        ltBps: 7500,
        rateModel: 'Linear',
        capacity: 75000,
        availableCapacity: 75000,
        status: 'Active',
        lender: '0xLenderD...'
    },
    {
        id: 'OFF-006',
        collateralAssets: [{ symbol: 'ETH' }, { symbol: 'BTC' }],
        borrowAsset: { symbol: 'SUI' },
        maxLtvBps: 7500,
        ltBps: 8500,
        rateModel: 'Kinked',
        capacity: 120000,
        availableCapacity: 120000,
        status: 'Active',
        lender: '0xLenderE...'
    },
]

export type RiskParameter = {
    asset: { symbol: string };
    chain: string;
    ltv: number;
    liquidationThreshold: number;
    liquidationBonus: number;
    oracle: string;
    status: 'Active' | 'Paused';
};

export const riskParameters: RiskParameter[] = [
    { asset: { symbol: 'BTC' }, chain: 'Bitcoin', ltv: 0.7, liquidationThreshold: 0.8, liquidationBonus: 0.05, oracle: 'Pyth', status: 'Active' },
    { asset: { symbol: 'ETH' }, chain: 'Ethereum', ltv: 0.75, liquidationThreshold: 0.85, liquidationBonus: 0.05, oracle: 'Pyth', status: 'Active' },
    { asset: { symbol: 'SOL' }, chain: 'Solana', ltv: 0.65, liquidationThreshold: 0.75, liquidationBonus: 0.075, oracle: 'Switchboard', status: 'Active' },
    { asset: { symbol: 'SUI' }, chain: 'Sui', ltv: 0.5, liquidationThreshold: 0.6, liquidationBonus: 0.1, oracle: 'Supra', status: 'Paused' },
    { asset: { symbol: 'BNB' }, chain: 'BNB Chain', ltv: 0.6, liquidationThreshold: 0.7, liquidationBonus: 0.08, oracle: 'Pyth', status: 'Active' },
    { asset: { symbol: 'USDC' }, chain: 'Ethereum', ltv: 0.95, liquidationThreshold: 0.98, liquidationBonus: 0.01, oracle: 'Chainlink', status: 'Active' },
    { asset: { symbol: 'USDT' }, chain: 'Ethereum', ltv: 0.95, liquidationThreshold: 0.98, liquidationBonus: 0.01, oracle: 'Chainlink', status: 'Active' },
];

export const portfolioData = [
    { asset: 'BTC', value: 10000, fill: 'hsl(var(--chart-1))' },
    { asset: 'ETH', value: 7500, fill: 'hsl(var(--chart-2))' },
    { asset: 'SOL', value: 5000, fill: 'hsl(var(--chart-3))' },
    { asset: 'SUI', value: 2500, fill: 'hsl(var(--chart-4))' },
    { asset: 'USDC', value: 5000, fill: 'hsl(var(--chart-5))' },
];

export type Notification = {
    id: string;
    type: 'repayment' | 'liquidation' | 'health' | 'confirmation';
    title: string;
    description: string;
    timestamp: string;
    read: boolean;
};

export const notifications: Notification[] = [
    {
        id: 'NOTIF-001',
        type: 'repayment',
        title: 'Repayment Successful',
        description: 'Your repayment of 500 SUI for loan LN-001 was successful.',
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
        read: false,
    },
    {
        id: 'NOTIF-002',
        type: 'health',
        title: 'Health Factor Warning',
        description: 'Your loan LN-002 is approaching liquidation with a Health Factor of 0.85.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
        read: false,
    },
    {
        id: 'NOTIF-003',
        type: 'liquidation',
        title: 'Loan Liquidated',
        description: 'Your loan LN-002 has been liquidated due to a low Health Factor.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
        read: true,
    },
    {
        id: 'NOTIF-004',
        type: 'confirmation',
        title: 'Collateral Confirmed',
        description: 'Your BTC collateral for loan LN-001 has been confirmed on-chain.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        read: true,
    }
];
