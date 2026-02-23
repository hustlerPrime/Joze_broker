<?php
namespace App\Controllers;

use App\Database;

class AuthController {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance();
    }
    
    public function showLogin() {
        require __DIR__ . '/../Views/login.php';
    }
    
    public function showRegister() {
        require __DIR__ . '/../Views/register.php';
    }
    
    public function login() {
        session_start();
        header('Content-Type: application/json');
        
        $data = json_decode(file_get_contents('php://input'), true);
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';
        
        if (empty($email) || empty($password)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Email and password are required']);
            return;
        }
        
        $user = $this->db->fetchOne("SELECT * FROM users WHERE email = ?", [$email]);
        
        if ($user && password_verify($password, $user['password'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            $_SESSION['email'] = $user['email'];
            
            echo json_encode([
                'success' => true,
                'message' => 'Login successful',
                'redirect' => '/dashboard'
            ]);
        } else {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
        }
    }
    
    public function register() {
        header('Content-Type: application/json');
        
        $data = json_decode(file_get_contents('php://input'), true);
        $username = $data['username'] ?? '';
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';
        
        if (empty($username) || empty($email) || empty($password)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'All fields are required']);
            return;
        }
        
        // Check if user exists
        $exists = $this->db->fetchOne("SELECT id FROM users WHERE email = ? OR username = ?", [$email, $username]);
        
        if ($exists) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'User already exists']);
            return;
        }
        
        // Create user
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        $userId = $this->db->insert('users', [
            'username' => $username,
            'email' => $email,
            'password' => $hashedPassword
        ]);
        
        // Create default balances
        $currencies = ['USDT', 'BTC', 'ETH'];
        foreach ($currencies as $currency) {
            $this->db->insert('balances', [
                'user_id' => $userId,
                'currency' => $currency,
                'available_balance' => 0
            ]);
        }
        
        echo json_encode([
            'success' => true,
            'message' => 'Registration successful',
            'redirect' => '/login'
        ]);
    }
    
    public function logout() {
        session_start();
        session_destroy();
        header('Location: /');
        exit;
    }
}
