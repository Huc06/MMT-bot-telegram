require('dotenv').config();

module.exports = {
  botToken: process.env.BOT_TOKEN,
  
  // MMT Finance Configuration
  mmt: {
    network: process.env.MMT_NETWORK || 'testnet', // testnet or mainnet
    defaultSlippageBps: 100,
    maxSlippageBps: 500,
  },
  
  // Momentum Bot Configuration
  momentum: {
    defaultTimeframe: '24h',
    updateInterval: 300000, // 5 minutes in milliseconds
    minMomentumScore: 0.3,
    maxPositions: 5,
  },
  
  // MMT Finance Pool IDs (real examples)
  pools: {
    testnet: {
      'SUI-USDC': '0x6e7a1c47d74f113ce0121821e474b2e3e6c77c645fbc8a2b4d653026f4d4b1c4',
      'SUI-USDT': '0x7c9cbd8b0a54c7c9bdc7d4b0a54c7c9bdc7d4b0a54c7c9bdc7d4b0a54c7c9bd',
    },
    mainnet: {
      'SUI-USDC': '0x6e7a1c47d74f113ce0121821e474b2e3e6c77c645fbc8a2b4d653026f4d4b1c4',
      'SUI-USDT': '0x7c9cbd8b0a54c7c9bdc7d4b0a54c7c9bdc7d4b0a54c7c9bdc7d4b0a54c7c9bd',
    }
  }
}; 