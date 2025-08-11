# 🚀 Momentum Bot

A powerful Telegram bot for advanced momentum trading strategies using MMT Finance's CLMM SDK.

## ✨ Features

### 🚀 **Momentum Trading**
- Pool momentum analysis
- Trading signal generation
- Automated position management
- Risk assessment tools

### 💧 **Liquidity Management**
- Add liquidity to profitable pools
- Position monitoring
- Fee collection
- Portfolio optimization

### 📊 **Advanced Analytics**
- Real-time momentum indicators
- Price change analysis
- Volume analysis
- Volatility metrics

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd momentum-bot
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file with the following variables:
```env
# Telegram Bot Configuration
BOT_TOKEN=your_telegram_bot_token_here

# MMT Finance Configuration
MMT_NETWORK=testnet
# MMT_NETWORK=mainnet
```

4. **Start the bot**
```bash
npm start
```

## 📱 Bot Commands

- `/start` - Welcome message and main menu
- `/menu` - Access main menu

## 🎯 Main Menu Options

### 🚀 **Momentum**
- **Analyze Pool Momentum**: Get trading signals
- **Add Liquidity**: Provide liquidity to pools
- **Claim Fees**: Collect earned fees
- **Position Management**: Manage liquidity positions
- **Settings**: Configure bot parameters

### 📊 **Portfolio**
- View token balances
- Monitor positions
- Track performance
- Fee earnings overview

### ⚙️ **Settings**
- Network configuration
- Momentum parameters
- Update intervals
- Risk settings

## 🔧 Configuration

### MMT Finance Settings
- **Network**: Choose between testnet and mainnet
- **Default Slippage**: Set default slippage tolerance
- **Max Slippage**: Maximum allowed slippage

### Momentum Bot Settings
- **Update Interval**: How often to refresh momentum data
- **Min Momentum Score**: Minimum score for trading signals
- **Max Positions**: Maximum number of concurrent positions

## 🚀 Advanced Features

### Momentum Analysis
The bot analyzes pool data to provide:
- Momentum scores
- Price change indicators
- Volume analysis
- Volatility metrics
- Trading recommendations

### Automated Trading
- Signal-based position entry
- Risk management
- Portfolio rebalancing
- Fee optimization

## 📚 Dependencies

- **@mmt-finance/clmm-sdk**: MMT Finance CLMM SDK
- **@mysten/sui**: Sui blockchain integration
- **telegraf**: Telegram bot framework
- **axios**: HTTP client

## 🔒 Security Features

- Environment variable protection
- Private key management
- Slippage protection
- Transaction validation
- Error handling

## 🚧 Development Status

- ✅ **Core Infrastructure**: Complete
- ✅ **Momentum Service**: Complete
- ✅ **Bot Commands**: Complete
- 🚧 **Live Trading**: In Development
- 🚧 **Advanced Analytics**: Planned
- 🚧 **Portfolio Management**: Planned

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the configuration examples

---

**⚠️ Disclaimer**: This bot is for educational and development purposes. Always test thoroughly on testnet before using on mainnet. Cryptocurrency trading involves risk. 