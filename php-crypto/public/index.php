<?php
// Start session
session_start();

// Autoload
spl_autoload_register(function ($class) {
    $file = __DIR__ . '/../src/' . str_replace('\\', '/', str_replace('App\\', '', $class)) . '.php';
    if (file_exists($file)) {
        require $file;
    }
});

// Load configuration
$config = require __DIR__ . '/../config/app.php';

// Create router
$router = new App\Router();

// Define routes
$router->get('/', 'HomeController@index');
$router->get('/dashboard', 'HomeController@dashboard');

// Auth routes
$router->get('/login', 'AuthController@showLogin');
$router->get('/register', 'AuthController@showRegister');
$router->post('/api/auth/login', 'AuthController@login');
$router->post('/api/auth/register', 'AuthController@register');
$router->get('/logout', 'AuthController@logout');

// API routes
$router->get('/api/markets', 'ApiController@getMarkets');
$router->get('/api/markets/{pair}', 'ApiController@getMarket');
$router->get('/api/balances', 'ApiController@getBalances');
$router->post('/api/orders', 'ApiController@placeOrder');
$router->get('/api/orders', 'ApiController@getOrders');

// Dispatch
$router->dispatch();
