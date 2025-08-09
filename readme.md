# 🚀 Zircuit Trading Bot

A professional Telegram bot for getting real-time swap estimates using the GUD Trading Engine API and Zircuit SDK integration.

## ✨ Features

- 🔄 **Swap Estimates**: Get real-time swap estimates for mainnet tokens
- 🌐 **Multi-Chain Support**: Ethereum, Base, Optimism, Arbitrum, and Zircuit mainnets
- 💰 **Token Support**: ETH, USDC, USDT across different chains
- 🎯 **Professional UI**: Clean inline keyboard interface
- ⚡ **Fast Response**: Quick API integration with GUD Engine
- 🔒 **Secure**: Optional relayer wallet for transaction execution

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Telegram Bot Token
- GUD Trading Engine API Key
- Ethereum RPC URL

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Huc06/zircuit-bot-telegram.git
cd zircuit-bot-telegram
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
# Edit .env with your actual values
```

4. **Start the bot**
```bash
npm start
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file with the following variables:

```env
# Telegram Bot Token (required)
BOT_TOKEN=your_telegram_bot_token_here

# Ethereum RPC URL (required)
RPC_URL=https://eth-mainnet.g.alchemy.com/v2/your_api_key

# GUD Trading Engine API Key (required)
GUD_API_KEY=your_gud_api_key_here

# Optional: Relayer Private Key for transaction execution
RELAYER_PRIVATE_KEY=0x1234...abcd
```

### Supported Chains

| Chain | Chain ID | Description |
|-------|----------|-------------|
| Ethereum | 1 | Ethereum Mainnet |
| Base | 8453 | Base Network |
| Optimism | 10 | Optimism Network |
| Arbitrum | 42161 | Arbitrum One |
| Zircuit | 48900 | Zircuit Network |

## 📱 Bot Commands

### Available Commands

- `/start` - Initialize the bot and show welcome message
- `/swap` - Display swap pair selection menu

### Swap Pairs

The bot supports the following mainnet swap pairs:

- **ETH ↔ USDC** (Ethereum)
- **USDC ↔ ETH** (Ethereum) 
- **USDC ↔ USDT** (Ethereum)
- **USDC ↔ ETH** (Base)

## 🏗️ Architecture

```
src/
├── bot.js              # Main bot entry point
├── config.js           # Configuration management
├── logger.js           # Logging utility
├── commands/
│   └── swap.js        # Swap command handlers
└── services/
    ├── gudEngine.js   # GUD Trading Engine API
    └── zircuit.js     # EVM provider & wallet management
```

## 🔌 API Integration

### GUD Trading Engine

The bot integrates with the GUD Trading Engine API for swap estimates:

- **Base URL**: `https://trading.ai.zircuit.com/api/engine/v1`
- **Authentication**: Bearer token via `GUD_API_KEY`
- **Endpoints**: `/order/estimate`, `/order/status`

### Example API Request

```javascript
{
  srcChainId: 1,
  srcToken: "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE",
  srcAmountWei: "10000000000000000", // 0.01 ETH
  destToken: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606EB48",
  destChainId: 1,
  slippageBps: 100,
  userAccount: "0x0000...",
  destReceiver: "0x0000..."
}
```

## 🎨 User Interface

### Inline Keyboard Layout

```
┌─────────────────────────────────────┐
│  ETH → USDC (Ethereum)             │
│  USDC → ETH (Ethereum)             │
│  USDC → USDT (Ethereum)            │
│  USDC → ETH (Base)                 │
└─────────────────────────────────────┘
```

### Response Format

```
🟢 Mainnet 🔄 Swap Estimate: 0.01 ETH → USDC
📍 Chain: mainnet (ID: 1)
💰 Expected Amount: 18.45 USDC
⚠️ Minimum Amount: 18.27 USDC
🆔 Trade ID: abc123...
💸 Fees: {...}
```

## 🚀 Development

### Running in Development Mode

```bash
# Start with nodemon for auto-reload
npm run dev

# Or start normally
npm start
```

### Adding New Features

1. **New Commands**: Add handlers in `src/commands/`
2. **New Services**: Extend `src/services/`
3. **New Chains**: Update `src/config.js` and token definitions

### Testing

```bash
# Test bot functionality
npm test

# Check code quality
npm run lint
```

## 📚 Documentation

- **[Telegram Setup Guide](TELEGRAM_SETUP.md)** - Complete bot setup instructions
- **[API Documentation](https://trading.ai.zircuit.com/api/docs)** - GUD Engine API reference
- **[Zircuit Documentation](https://docs.zircuit.com/)** - Zircuit network information

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: [GitHub Issues](https://github.com/Huc06/zircuit-bot-telegram/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Huc06/zircuit-bot-telegram/discussions)
- **Telegram**: Contact the bot directly for support

## 🔮 Roadmap

- [ ] **Price Feeds**: Real-time token price information
- [ ] **Portfolio Tracking**: User portfolio management
- [ ] **Alert System**: Price and trade alerts
- [ ] **Multi-language Support**: Internationalization
- [ ] **Advanced Trading**: Limit orders and DCA strategies

---

**🎉 Built with ❤️ for the Zircuit community!** 