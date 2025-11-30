export const supportedChains = [
  {
    id: 1, // Ethereum Mainnet
    name: 'Ethereum',
    rpc: 'https://mainnet.infura.io/v3/YOUR_INFURA_KEY',
    explorer: 'https://etherscan.io',
    currencies: ['USDT', 'ETH', 'USDC', 'DAI'],
  },
  {
    id: 137, // Polygon
    name: 'Polygon',
    rpc: 'https://polygon-rpc.com',
    explorer: 'https://polygonscan.com',
    currencies: ['USDT', 'MATIC', 'WMATIC'],
  },
  {
    id: 56, // BSC
    name: 'BSC',
    rpc: 'https://bsc-dataseed.binance.org',
    explorer: 'https://bscscan.com',
    currencies: ['USDT', 'BNB'],
  },
  {
    id: 80001, // Polygon Mumbai Testnet (test için)
    name: 'Mumbai',
    // ... benzer
  },
  // Tron (TRC20 USDT için)
  {
    id: 'tron',
    name: 'Tron',
    rpc: 'https://api.trongrid.io',
    explorer: 'https://tronscan.org',
    currencies: ['USDT', 'TRX'],
  },
  // Solana (SPL token'lar için)
  {
    id: 'solana',
    name: 'Solana',
    rpc: 'https://api.mainnet-beta.solana.com',
    explorer: 'https://solscan.io',
    currencies: ['USDT', 'SOL'],
  },
  // Bitcoin
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    rpc: 'https://blockstream.info/api', // Electrum benzeri
    explorer: 'https://blockchair.com/bitcoin',
    currencies: ['BTC'],
  },
  // Daha fazla: Avalanche, Arbitrum, Optimism, Near, Cosmos (IBC ile) – 15+ ekle
];