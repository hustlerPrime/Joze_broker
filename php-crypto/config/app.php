<?php
return [
    'name' => 'ZOOMEX',
    'url' => getenv('APP_URL') ?: 'http://localhost',
    'timezone' => 'UTC',
    'session_lifetime' => 7200, // 2 hours
    'api_key' => getenv('API_KEY') ?: 'your-secure-api-key-here',
];
