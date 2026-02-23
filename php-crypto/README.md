# ZOOMEX Crypto Exchange - PHP Edition

A full-featured cryptocurrency exchange platform built with plain PHP, MySQL, and vanilla JavaScript.

## Features

- ✅ Custom PHP routing (no framework)
- ✅ User authentication (registration, login, logout)
- ✅ Session management
- ✅ MySQL database with complete schema
- ✅ Trading interface with real-time market data
- ✅ Order placement system
- ✅ Balance management
- ✅ Secure password hashing
- ✅ Prepared statements for SQL injection prevention
- ✅ Responsive design matching ZOOMEX
- ✅ REST API endpoints
- ✅ AJAX-powered updates

## Installation

### Requirements
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Apache with mod_rewrite enabled
- PDO MySQL extension

### Setup Instructions

1. **Upload files to your server**
   - Upload all files to your web root directory
   - Ensure `public` folder is your document root

2. **Configure database**
   - Create a MySQL database
   - Import `database.sql` to create tables
   - Update `config/database.php` with your credentials:
     ```php
     'host' => 'localhost',
     'database' => 'zoomex_crypto',
     'username' => 'your_username',
     'password' => 'your_password'
     ```

3. **Set permissions**
   ```bash
   chmod 755 public
   chmod 644 public/.htaccess
   ```

4. **Environment Variables (Optional)**
   Create a `.env` file or set these in your hosting panel:
   ```
   DB_HOST=localhost
   DB_NAME=zoomex_crypto
   DB_USER=your_username
   DB_PASS=your_password
   APP_URL=https://yourdomain.com
   ```

5. **Enable mod_rewrite**
   Ensure Apache's mod_rewrite module is enabled for clean URLs

## Default Login

After importing the database, you can login with:
- **Email:** admin@zoomex.com
- **Password:** admin123

**⚠️ IMPORTANT: Change this password immediately after first login!**

## Project Structure

```
/
├── public/               # Web root (point your domain here)
│   ├── index.php        # Entry point
│   ├── .htaccess        # Apache rewrite rules
│   └── assets/
│       ├── css/
│       ├── js/
│       └── images/
├── src/
│   ├── Controllers/     # Request handlers
│   ├── Models/          # Database models
│   ├── Views/           # HTML templates
│   ├── Database.php     # Database connection
│   └── Router.php       # Custom router
├── config/              # Configuration files
│   ├── database.php
│   └── app.php
└── database.sql         # Database schema
```

## API Endpoints

### Public Endpoints
- `GET /` - Homepage
- `GET /login` - Login page
- `GET /register` - Registration page
- `GET /api/markets` - Get all market data
- `GET /api/markets/{pair}` - Get specific market data

### Authenticated Endpoints
- `GET /dashboard` - User dashboard
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /logout` - Logout
- `GET /api/balances` - Get user balances
- `POST /api/orders` - Place order
- `GET /api/orders` - Get user orders

## Security Features

- Password hashing with PHP's `password_hash()`
- Prepared statements for all SQL queries
- Session management
- XSS protection with `htmlspecialchars()`
- CSRF protection (can be enhanced)
- Input validation

## Deployment

### Shared Hosting (cPanel)
1. Upload files via FTP/File Manager
2. Create MySQL database in cPanel
3. Import database.sql
4. Update config/database.php
5. Ensure document root points to `public` folder

### VPS/Dedicated Server
1. Clone repository
2. Configure Apache/Nginx virtual host
3. Point document root to `public` folder
4. Set up MySQL database
5. Configure environment variables
6. Restart web server

### Nginx Configuration Example
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/zoomex/public;
    index index.php;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        include fastcgi_params;
    }
}
```

## Customization

### Change Branding
- Update logo in `src/Views/home.php`
- Modify colors in `public/assets/css/style.css`
- Change site name in config files

### Add New Crypto Pairs
```sql
INSERT INTO market_data (pair, last_price, change_24h, high_24h, low_24h, volume_24h) 
VALUES ('NEWUSDT', 100.00, 0.00, 105.00, 95.00, 1000000.00);
```

## Support

For issues or questions:
- Check Apache error logs
- Enable PHP error reporting for debugging
- Ensure database connection is working
- Verify `.htaccess` is being read

## License

This project is provided as-is for educational and commercial use.

## Credits

Built with ❤️ using plain PHP, MySQL, and vanilla JavaScript
