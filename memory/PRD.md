# ZOOMEX Crypto Exchange Interface - Product Requirements Document

## Original Problem Statement
Replicate the ZOOMEX cryptocurrency exchange interface (https://www.zoouclouds.com/) with exact design, layout, and functionality.

## User Personas
- **Primary**: Cryptocurrency traders and investors
- **Secondary**: New users exploring crypto markets
- **Tertiary**: Day traders monitoring multiple pairs

## Architecture & Tech Stack
- **Frontend**: React 19, Tailwind CSS, Lucide React icons
- **Styling**: Dark theme with cyan accents (#1a2332 background, cyan #00d9d9)
- **Layout**: Mobile-first responsive design
- **Navigation**: Fixed header + sticky bottom navigation

## What's Been Implemented (December 2025)

### ✅ Completed Features

#### 1. Header Component
- Z logo with circular background
- Search bar with "Search coin name" placeholder
- Notification bell icon with red dot indicator
- Chat/message icon
- Fixed position with dark background
- Border bottom separator

#### 2. Banner Section
- Full-width promotional image
- Rounded corners
- Responsive height (mobile: 128px, desktop: 192px)
- Professional imagery

#### 3. News Card
- ZOOMEX logo in cyan with bold branding
- Breaking news headline in yellow text
- "PRESIDENT TRUMP NAMES XRP, SOL, ADA, BTC AND ETH AS PART OF US CRYPTO RESERVE"
- Crypto coin icons on the right (Bitcoin, altcoins)
- Dark card background with padding

#### 4. Quick Actions Grid
- 8 action buttons in 4x2 grid:
  - Row 1: Invite, Deposit, Withdraw, Help Center
  - Row 2: Pledge Loan, Mining Machine, Crypto Arbitrage, Loan
- Icon-based navigation with lucide-react icons
- Circular icon containers with borders
- Labels below each icon
- Hover effects with background color change

#### 5. Featured Crypto Cards
- 3-column grid displaying top cryptos:
  - BTC/USDT: $66,508.93 (-2.28%)
  - ETH/USDT: $1,926.31 (-2.51%)
  - ETC/USDT: $33.0166 (-1.3%)
- Price display with USD equivalent
- Negative percentage badges in red/pink
- Dark card backgrounds with borders

#### 6. Market Tabs
- Three tabs: Hot (default), Gainers, New
- Active tab highlighted in cyan with bottom border
- Inactive tabs in gray with hover states
- Smooth transitions

#### 7. Trading List
- Table with 3 columns:
  - Trading pair (left aligned)
  - Latest price (right aligned)
  - 24h change (right aligned with badge)
- 15 trading pairs:
  - BTCUSDT, ETHUSDT, XRPUSDT, SOLUSDT, EOSUSDT
  - BCHUSDT, LTCUSDT, ETCUSDT, LINKUSDT, DOGEUSDT
  - DOTUSDT, ADAUSDT, USDCUSDT, SHIBUSDT, MANAUSDT
- Negative percentages in red/pink rounded badges
- Row hover effects
- Scrollable list

#### 8. Bottom Navigation
- Fixed bottom bar with 4 tabs:
  - Home (active by default)
  - Market
  - Trade
  - Assets
- Icon + label for each tab
- Active state in cyan color
- Inactive state in gray
- Smooth color transitions
- Grid layout for equal spacing

## Design System

### Colors
- **Background**: #1a2332 (dark slate)
- **Secondary BG**: #0f1621 (darker)
- **Accent**: #00d9d9 (cyan/turquoise)
- **Text Primary**: #ffffff (white)
- **Text Secondary**: #9ca3af (gray)
- **Negative**: #ff4d6d (red/pink)
- **Positive**: #10b981 (green - for future use)
- **Border**: #374151 (gray)

### Typography
- Font Family: System sans-serif stack
- Headers: Bold, white
- Body: Regular, white/gray
- Labels: Small (12px), uppercase for some sections
- Prices: Bold, large for featured

### Components
- **Buttons**: Rounded, hover effects, cyan active states
- **Cards**: Rounded corners (8px), dark backgrounds, borders
- **Badges**: Rounded-full, colored backgrounds with opacity
- **Icons**: 24px standard size, cyan for actions
- **Spacing**: Consistent 16px (1rem) base spacing

## Mock Data Used
All content uses mock data from `/app/frontend/src/cryptoMock.js`:
- 15 cryptocurrency trading pairs
- Realistic prices and 24h changes
- Featured cryptos (BTC, ETH, ETC)
- News headline
- Quick action items

## Current State
- ✅ Fully functional UI matching ZOOMEX design
- ✅ Responsive mobile-first layout
- ✅ All sections implemented
- ✅ Mock data displaying correctly
- ✅ Interactive tabs and navigation
- ⚠️ Uses mock data (no live price feeds)
- ⚠️ No backend/trading functionality

## Prioritized Backlog

### P0 - Critical (Future Backend)
- WebSocket integration for real-time price updates
- User authentication system
- Trading functionality (buy/sell)
- Wallet integration
- Transaction history

### P1 - High Priority Features
- Live market data API integration
- Price charts/candlesticks
- Order book display
- Portfolio tracking
- Deposit/withdrawal functionality
- KYC verification flow

### P2 - Nice to Have
- Push notifications for price alerts
- Advanced trading features (limit orders, stop-loss)
- Trading analytics and insights
- Multi-language support
- Dark/light theme toggle
- Mobile app conversion
- Social trading features

## Next Action Items
1. Integrate live cryptocurrency price API (e.g., Binance, CoinGecko)
2. Add price charts using charting library (TradingView, Recharts)
3. Implement WebSocket for real-time updates
4. Build backend for user management
5. Add wallet connection functionality
6. Implement trading engine
7. Security hardening and testing
8. Performance optimization for large datasets

## Technical Notes
- Hot reload enabled for development
- Component-based architecture for reusability
- Tailwind CSS for styling consistency
- Lucide React for icons
- Mock data easily replaceable with API calls
