<?php
namespace App\Controllers;

use App\Database;

class HomeController {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance();
    }
    
    public function index() {
        // Get market data
        $markets = $this->db->fetchAll("SELECT * FROM market_data ORDER BY pair ASC");
        
        // Load view
        require __DIR__ . '/../Views/home.php';
    }
    
    public function dashboard() {
        session_start();
        
        if (!isset($_SESSION['user_id'])) {
            header('Location: /login');
            exit;
        }
        
        $userId = $_SESSION['user_id'];
        $user = $this->db->fetchOne("SELECT * FROM users WHERE id = ?", [$userId]);
        $balances = $this->db->fetchAll("SELECT * FROM balances WHERE user_id = ?", [$userId]);
        $markets = $this->db->fetchAll("SELECT * FROM market_data ORDER BY pair ASC");
        
        require __DIR__ . '/../Views/dashboard.php';
    }
}
