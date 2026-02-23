// Main JavaScript for ZOOMEX

// Tab switching
document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('.trading-row');
            
            rows.forEach(row => {
                const pairName = row.querySelector('.pair-name').textContent.toLowerCase();
                if (pairName.includes(query)) {
                    row.style.display = 'grid';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // Auto-refresh market data every 5 seconds
    setInterval(refreshMarketData, 5000);
});

async function refreshMarketData() {
    try {
        const response = await fetch('/api/markets');
        const result = await response.json();
        
        if (result.success) {
            updateMarketList(result.data);
        }
    } catch (error) {
        console.error('Error refreshing market data:', error);
    }
}

function updateMarketList(markets) {
    const tradingList = document.getElementById('tradingList');
    if (!tradingList) return;
    
    tradingList.innerHTML = markets.map(market => `
        <div class="trading-row">
            <div class="pair-name">${market.pair}</div>
            <div class="price">${formatPrice(market.last_price)}</div>
            <div class="change">
                <span class="change-badge ${market.change_24h < 0 ? 'negative' : 'positive'}">
                    ${formatChange(market.change_24h)}%
                </span>
            </div>
        </div>
    `).join('');
}

function formatPrice(price) {
    const num = parseFloat(price);
    if (num < 0.01) {
        return num.toFixed(8);
    } else if (num < 1) {
        return num.toFixed(6);
    } else {
        return num.toFixed(2);
    }
}

function formatChange(change) {
    return parseFloat(change).toFixed(2);
}
