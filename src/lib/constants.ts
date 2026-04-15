export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
export const AGENT_WS_URL = process.env.NEXT_PUBLIC_AGENT_WS_URL || 'ws://localhost:3001';
export const SOLANA_RPC_URL = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';

export const JUPITER_CAPABILITIES = [
  { id: 'swap', name: 'Token Swap', icon: 'ArrowLeftRight', description: 'Instantly swap any Solana tokens at the best price', example: 'Swap 2 SOL for USDC', color: 'from-blue-500 to-cyan-500' },
  { id: 'dca', name: 'DCA', icon: 'Clock', description: 'Automated dollar-cost averaging at regular intervals', example: 'Buy $10 SOL every 10 minutes', color: 'from-purple-500 to-pink-500' },
  { id: 'limit', name: 'Limit Orders', icon: 'Target', description: 'Place orders that trigger at your target price', example: 'Buy SOL when it hits $140', color: 'from-amber-500 to-orange-500' },
  { id: 'portfolio', name: 'Portfolio', icon: 'PieChart', description: 'Track all your holdings and DeFi positions', example: 'Show my portfolio', color: 'from-green-500 to-emerald-500' },
  { id: 'price', name: 'Price Check', icon: 'TrendingUp', description: 'Real-time token prices from Jupiter', example: "What's the price of SOL?", color: 'from-rose-500 to-red-500' },
  { id: 'earn', name: 'Earn/Lend', icon: 'Wallet', description: 'Deposit tokens to earn yield via Jupiter Lend', example: 'Deposit 100 USDC to earn', color: 'from-teal-500 to-green-500' },
  { id: 'predict', name: 'Predictions', icon: 'Zap', description: 'Trade on real-world event outcomes', example: 'Show prediction markets', color: 'from-indigo-500 to-violet-500' },
  { id: 'search', name: 'Token Search', icon: 'Search', description: 'Find and research any Solana token', example: 'Search for Jupiter token', color: 'from-sky-500 to-blue-500' },
];
