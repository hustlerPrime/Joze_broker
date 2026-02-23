<?php
namespace App\Controllers;

use App\Database;

class ApiController {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance();
        header('Content-Type: application/json');
    }
    
    public function getMarkets() {
        $markets = $this->db->fetchAll("SELECT * FROM market_data ORDER BY pair ASC");
        echo json_encode(['success' => true, 'data' => $markets]);
    }
    
    public function getMarket($pair) {
        $market = $this->db->fetchOne("SELECT * FROM market_data WHERE pair = ?", [$pair]);
        
        if ($market) {
            echo json_encode(['success' => true, 'data' => $market]);
        } else {
            http_response_code(404);
            echo json_encode(['success' => false, 'message' => 'Market not found']);
        }
    }
    
    public function getBalances() {
        session_start();
        
        if (!isset($_SESSION['user_id'])) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Unauthorized']);
            return;
        }
        
        $balances = $this->db->fetchAll("SELECT * FROM balances WHERE user_id = ?", [$_SESSION['user_id']]);
        echo json_encode(['success' => true, 'data' => $balances]);
    }
    
    public function placeOrder() {
        session_start();
        
        if (!isset($_SESSION['user_id'])) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Unauthorized']);
            return;
        }
        
        $data = json_decode(file_get_contents('php://input'), true);
        $pair = $data['pair'] ?? '';
        $type = $data['type'] ?? '';
        $amount = $data['amount'] ?? 0;
        $price = $data['price'] ?? null;
        
        if (empty($pair) || empty($type) || $amount <= 0) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Invalid order parameters']);
            return;
        }
        
        // Insert order
        $orderId = $this->db->insert('orders', [
            'user_id' => $_SESSION['user_id'],
            'pair' => $pair,
            'type' => $type,
            'order_type' => $price ? 'limit' : 'market',
            'amount' => $amount,
            'price' => $price,
            'status' => 'pending'
        ]);
        
        echo json_encode([
            'success' => true,
            'message' => 'Order placed successfully',
            'order_id' => $orderId
        ]);
    }
    
    public function getOrders() {
        session_start();
        
        if (!isset($_SESSION['user_id'])) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Unauthorized']);
            return;
        }
        
        $orders = $this->db->fetchAll(
            "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 50",
            [$_SESSION['user_id']]
        );
        
        echo json_encode(['success' => true, 'data' => $orders]);
    }
}
