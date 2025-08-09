# 🚀 Hướng Dẫn Thiết Lập Bot Telegram Zircuit Trading

## 📱 Thiết Lập Bot Trên Telegram

### Bước 1: Tạo Bot Mới
1. **Mở Telegram** và tìm `@BotFather`
2. **Gửi lệnh** `/newbot`
3. **Đặt tên bot**: `Zircuit Trading Bot`
4. **Đặt username**: `ZircuitTradeBot` (phải kết thúc bằng `bot`)
5. **Lưu token** được cung cấp

### Bước 2: Cấu Hình Bot
Gửi các lệnh sau cho `@BotFather`:

```
/setdescription - Mô tả bot
/setabouttext - Thông tin về bot
/setuserpic - Đặt ảnh đại diện
/setcommands - Thiết lập menu lệnh
```

**Menu Commands:**
```
swap - Get swap estimates on Mainnet
start - Start the bot
help - Show help information
```

### Bước 3: Thiết Lập Bot Commands
Gửi `/setcommands` và nhập:

```
swap - 🔄 Get swap estimates for mainnet tokens
start - 🚀 Start the trading bot
help - ❓ Show help and instructions
```

### Bước 4: Tùy Chỉnh Bot
- **Description**: "🚀 Professional trading bot powered by Zircuit and GUD Engine"
- **About**: "Get real-time swap estimates across multiple mainnet chains including Ethereum, Base, Optimism, Arbitrum, and Zircuit."
- **Profile Picture**: Sử dụng logo Zircuit hoặc icon trading

## 🎨 Tùy Chỉnh Giao Diện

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

## 🔧 Cấu Hình Nâng Cao

### Bot Settings
- **Privacy Mode**: Bật để bot không đọc tin nhắn nhóm
- **Inline Mode**: Tắt (không cần thiết)
- **Group Privacy**: Bật để bot chỉ hoạt động khi được gọi

### Channel Integration
Tạo channel `@ZircuitTrading` để:
- Đăng thông báo về bot
- Chia sẻ hướng dẫn sử dụng
- Cập nhật tính năng mới

## 📊 Analytics & Monitoring

### Bot Statistics
Sử dụng `@BotFather` để xem:
- Số lượng người dùng
- Số tin nhắn được gửi
- Hiệu suất bot

### Monitoring Commands
```
/mybots - Xem danh sách bot
/stats - Thống kê bot
```

## 🚨 Troubleshooting

### Lỗi Thường Gặp
1. **Bot không phản hồi**: Kiểm tra server và token
2. **Lỗi API**: Kiểm tra GUD_API_KEY
3. **Lỗi RPC**: Kiểm tra RPC_URL

### Debug Commands
```
/start - Test bot response
/swap - Test swap functionality
```

## 🌟 Tính Năng Nâng Cao

### Webhook Setup (Tùy chọn)
```bash
# Set webhook URL
curl -F "url=https://yourdomain.com/webhook" \
     https://api.telegram.org/bot<BOT_TOKEN>/setWebhook
```

### Custom Commands
Thêm các lệnh mới:
- `/price` - Xem giá token
- `/portfolio` - Quản lý portfolio
- `/alerts` - Thiết lập cảnh báo

## 📱 Test Bot

### Test Cases
1. **Start Command**: `/start`
2. **Swap Command**: `/swap`
3. **Pair Selection**: Chọn ETH → USDC
4. **Back Navigation**: Quay lại menu chính

### Expected Results
- Bot phản hồi nhanh chóng
- Giao diện đẹp và dễ sử dụng
- Thông tin estimate chính xác
- Navigation mượt mà

## 🎯 Best Practices

### User Experience
- Phản hồi nhanh (< 2 giây)
- Thông báo lỗi rõ ràng
- Giao diện nhất quán
- Hỗ trợ đa ngôn ngữ (có thể mở rộng)

### Security
- Không lưu thông tin nhạy cảm
- Validate input từ user
- Rate limiting cho API calls
- Log monitoring

---

**🎉 Chúc mừng! Bot của bạn đã sẵn sàng hoạt động chuyên nghiệp trên Telegram!** 