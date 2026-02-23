<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - ZOOMEX</title>
    <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="header-content">
            <a href="/" class="logo">
                <div class="logo-circle">Z</div>
                <span class="logo-text">ZOOMEX</span>
            </a>
            
            <div class="search-bar">
                <svg class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" placeholder="Search coin name" id="searchInput">
            </div>
            
            <div class="header-actions">
                <span style="color: var(--text-secondary); margin-right: 1rem;">
                    Welcome, <?php echo htmlspecialchars($user['username']); ?>!
                </span>
                <a href="/logout" class="btn btn-secondary">Logout</a>
            </div>
        </div>
    </header>

    <!-- Balance Cards -->
    <div style="padding: 2rem 1rem; max-width: 1400px; margin: 0 auto;">
        <h2 style="margin-bottom: 1.5rem; font-size: 1.5rem;">Your Balances</h2>
        
        <div class="crypto-grid" style="margin-bottom: 3rem;">
            <?php foreach ($balances as $balance): ?>
            <div class="crypto-card">
                <div class="crypto-pair"><?php echo htmlspecialchars($balance['currency']); ?></div>
                <div class="crypto-price"><?php echo number_format($balance['available_balance'], 8); ?></div>
                <div class="crypto-usd" style="margin-top: 0.5rem;">
                    <small>Locked: <?php echo number_format($balance['locked_balance'], 8); ?></small>
                </div>
            </div>
            <?php endforeach; ?>
        </div>

        <h2 style="margin-bottom: 1.5rem; font-size: 1.5rem;">Live Markets</h2>
        
        <div class="tabs">
            <button class="tab active">All Markets</button>
        </div>

        <div class="table-header">
            <div>Trading pair</div>
            <div class="text-right">Latest price</div>
            <div class="text-right">24h change</div>
        </div>

        <div class="trading-list" id="tradingList">
            <?php foreach ($markets as $market): ?>
            <div class="trading-row">
                <div class="pair-name"><?php echo htmlspecialchars($market['pair']); ?></div>
                <div class="price"><?php echo number_format($market['last_price'], strlen($market['last_price']) > 6 ? 8 : 2); ?></div>
                <div class="change">
                    <span class="change-badge <?php echo $market['change_24h'] < 0 ? 'negative' : 'positive'; ?>">
                        <?php echo number_format($market['change_24h'], 2); ?>%
                    </span>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- Bottom Navigation -->
    <nav class="bottom-nav">
        <div class="nav-grid">
            <a href="/" class="nav-item">
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span class="nav-label">Home</span>
            </a>
            <a href="/dashboard" class="nav-item">
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <span class="nav-label">Market</span>
            </a>
            <a href="/dashboard" class="nav-item">
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span class="nav-label">Trade</span>
            </a>
            <a href="/dashboard" class="nav-item active">
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span class="nav-label">Assets</span>
            </a>
        </div>
    </nav>

    <script src="/assets/js/main.js"></script>
</body>
</html>
