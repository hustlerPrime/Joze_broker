-- ZOOMEX Crypto Exchange Database Schema
-- Import this file into your MySQL database

CREATE DATABASE IF NOT EXISTS zoomex_crypto;
USE zoomex_crypto;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    phone VARCHAR(20),
    kyc_verified BOOLEAN DEFAULT FALSE,
    two_fa_enabled BOOLEAN DEFAULT FALSE,
    two_fa_secret VARCHAR(100),
    status ENUM('active', 'suspended', 'banned') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Balances table
CREATE TABLE IF NOT EXISTS balances (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    currency VARCHAR(10) NOT NULL,
    available_balance DECIMAL(20, 8) DEFAULT 0,
    locked_balance DECIMAL(20, 8) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_currency (user_id, currency),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    pair VARCHAR(20) NOT NULL,
    type ENUM('buy', 'sell') NOT NULL,
    order_type ENUM('market', 'limit') DEFAULT 'market',
    amount DECIMAL(20, 8) NOT NULL,
    price DECIMAL(20, 8),
    filled_amount DECIMAL(20, 8) DEFAULT 0,
    status ENUM('pending', 'partial', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_pair (pair),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Trades table
CREATE TABLE IF NOT EXISTS trades (
    id INT PRIMARY KEY AUTO_INCREMENT,
    buy_order_id INT NOT NULL,
    sell_order_id INT NOT NULL,
    buyer_id INT NOT NULL,
    seller_id INT NOT NULL,
    pair VARCHAR(20) NOT NULL,
    amount DECIMAL(20, 8) NOT NULL,
    price DECIMAL(20, 8) NOT NULL,
    total DECIMAL(20, 8) NOT NULL,
    fee DECIMAL(20, 8) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (buyer_id) REFERENCES users(id),
    FOREIGN KEY (seller_id) REFERENCES users(id),
    INDEX idx_pair (pair),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Transactions table (deposits/withdrawals)
CREATE TABLE IF NOT EXISTS transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    type ENUM('deposit', 'withdrawal') NOT NULL,
    currency VARCHAR(10) NOT NULL,
    amount DECIMAL(20, 8) NOT NULL,
    fee DECIMAL(20, 8) DEFAULT 0,
    address VARCHAR(255),
    txid VARCHAR(255),
    status ENUM('pending', 'processing', 'completed', 'failed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Market data cache table
CREATE TABLE IF NOT EXISTS market_data (
    id INT PRIMARY KEY AUTO_INCREMENT,
    pair VARCHAR(20) UNIQUE NOT NULL,
    last_price DECIMAL(20, 8) NOT NULL,
    change_24h DECIMAL(10, 4),
    high_24h DECIMAL(20, 8),
    low_24h DECIMAL(20, 8),
    volume_24h DECIMAL(20, 8),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_pair (pair)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sessions table
CREATE TABLE IF NOT EXISTS sessions (
    id VARCHAR(255) PRIMARY KEY,
    user_id INT,
    data TEXT,
    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_last_activity (last_activity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default market data (mock data)
INSERT INTO market_data (pair, last_price, change_24h, high_24h, low_24h, volume_24h) VALUES
('BTCUSDT', 66495.04, -2.30, 68000.00, 65800.00, 25000.50),
('ETHUSDT', 1924.23, -2.62, 1980.00, 1900.00, 150000.75),
('XRPUSDT', 1.39306, -1.94, 1.42, 1.36, 50000000.00),
('SOLUSDT', 80.5289, -5.30, 85.00, 79.50, 2500000.00),
('EOSUSDT', 0.7213, -2.32, 0.74, 0.71, 15000000.00),
('BCHUSDT', 545.12, -4.85, 573.00, 540.00, 125000.00),
('LTCUSDT', 52.95, -3.43, 54.80, 52.00, 500000.00),
('ETCUSDT', 33.0166, -1.30, 33.50, 32.80, 850000.00),
('LINKUSDT', 9.3402, -2.87, 9.61, 9.25, 3500000.00),
('DOGEUSDT', 0.096776, -0.52, 0.0974, 0.0962, 100000000.00),
('DOTUSDT', 1.3127, -2.83, 1.35, 1.30, 12000000.00),
('ADAUSDT', 0.271676, -1.77, 0.276, 0.269, 75000000.00),
('USDCUSDT', 1.0001, -0.02, 1.0002, 1.0000, 50000000.00),
('SHIBUSDT', 0.00000615, -1.13, 0.00000622, 0.00000610, 5000000000.00),
('MANAUSDT', 0.0216, -7.30, 0.0233, 0.0215, 85000000.00);

-- Create admin user (password: admin123 - CHANGE THIS!)
INSERT INTO users (username, email, password, full_name, kyc_verified, status) VALUES
('admin', 'admin@zoomex.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin User', TRUE, 'active');

-- Give admin some balance
INSERT INTO balances (user_id, currency, available_balance) VALUES
(1, 'USDT', 100000.00),
(1, 'BTC', 1.5),
(1, 'ETH', 10.0);
