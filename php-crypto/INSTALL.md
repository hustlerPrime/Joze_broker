# ZOOMEX PHP - Quick Start Guide

## 📦 What You Have

A complete cryptocurrency exchange platform with:
- Plain PHP (no framework required)
- MySQL database
- User authentication
- Trading system
- REST API
- Responsive design matching ZOOMEX

## 🚀 Quick Deploy to Any PHP Hosting

### Option 1: Shared Hosting (cPanel / Plesk)

1. **Upload Files**
   - Login to cPanel File Manager
   - Navigate to `public_html` or `www`
   - Upload entire `php-crypto` folder
   - Extract if zipped

2. **Setup Database**
   - Go to cPanel → MySQL Databases
   - Create new database: `zoomex_crypto`
   - Create new user with password
   - Grant ALL privileges to user
   - Go to phpMyAdmin
   - Import `database.sql`

3. **Configure**
   - Edit `config/database.php`:
   ```php
   'host' => 'localhost',
   'database' => 'your_db_name',
   'username' => 'your_db_user',
   'password' => 'your_db_password'
   ```

4. **Set Document Root**
   - In cPanel → Domains
   - Point your domain to `/public_html/php-crypto/public`
   - OR move contents of `public` to root and adjust paths

5. **Test**
   - Visit: `https://yourdomain.com`
   - Login: admin@zoomex.com / admin123
   - **Change password immediately!**

### Option 2: VPS (DigitalOcean, Linode, AWS)

```bash
# Install LAMP stack
sudo apt update
sudo apt install apache2 php php-mysql mysql-server

# Enable modules
sudo a2enmod rewrite
sudo systemctl restart apache2

# Upload files
cd /var/www/html
sudo git clone your-repo OR upload files

# Configure Apache
sudo nano /etc/apache2/sites-available/000-default.conf
```

Add:
```apache
<VirtualHost *:80>
    ServerName yourdomain.com
    DocumentRoot /var/www/html/php-crypto/public
    
    <Directory /var/www/html/php-crypto/public>
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

```bash
# Create database
sudo mysql
CREATE DATABASE zoomex_crypto;
CREATE USER 'zoomex'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL ON zoomex_crypto.* TO 'zoomex'@'localhost';
exit;

# Import schema
mysql -u zoomex -p zoomex_crypto < database.sql

# Set permissions
sudo chown -R www-data:www-data /var/www/html/php-crypto
sudo chmod -R 755 /var/www/html/php-crypto

# Restart Apache
sudo systemctl restart apache2
```

### Option 3: Docker (Optional)

```dockerfile
FROM php:8.1-apache
RUN docker-php-ext-install pdo pdo_mysql
RUN a2enmod rewrite
COPY . /var/www/html/
EXPOSE 80
```

## 🔧 Configuration

### Environment Variables
Create `.env` file (optional):
```env
DB_HOST=localhost
DB_NAME=zoomex_crypto
DB_USER=your_username
DB_PASS=your_password
APP_URL=https://yourdomain.com
```

### Security Checklist
- [ ] Change default admin password
- [ ] Update database credentials
- [ ] Enable HTTPS/SSL
- [ ] Set secure file permissions (755 for folders, 644 for files)
- [ ] Disable PHP error display in production
- [ ] Enable PHP opcache

## 📁 File Structure

```
php-crypto/
├── public/              ← POINT DOMAIN HERE
│   ├── index.php       ← Entry point
│   ├── .htaccess       ← URL rewriting
│   └── assets/
│       ├── css/
│       ├── js/
│       └── images/
├── src/
│   ├── Controllers/    ← Business logic
│   ├── Views/          ← HTML templates
│   ├── Database.php    ← DB connection
│   └── Router.php      ← URL routing
├── config/             ← Configuration
└── database.sql        ← Database schema
```

## 🌐 URL Structure

- `/` - Homepage
- `/login` - Login page
- `/register` - Registration
- `/dashboard` - User dashboard
- `/api/markets` - Market data API
- `/api/orders` - Trading API

## 🔐 Default Credentials

**Username:** admin@zoomex.com  
**Password:** admin123  

⚠️ **CHANGE IMMEDIATELY AFTER FIRST LOGIN**

## 🐛 Troubleshooting

### "Page not found" errors
- Enable Apache mod_rewrite: `sudo a2enmod rewrite`
- Check `.htaccess` exists in public folder
- Verify AllowOverride is set to All

### Database connection errors
- Check credentials in `config/database.php`
- Verify MySQL is running
- Test connection: `mysql -u username -p`

### Blank page / PHP errors
- Enable error display: Add to index.php:
  ```php
  ini_set('display_errors', 1);
  error_reporting(E_ALL);
  ```
- Check Apache error log: `tail -f /var/log/apache2/error.log`

### CSS/JS not loading
- Check file permissions: `chmod 644 public/assets/css/*`
- Verify document root points to `public` folder
- Clear browser cache

## 📊 Adding Crypto Pairs

```sql
INSERT INTO market_data 
(pair, last_price, change_24h, high_24h, low_24h, volume_24h) 
VALUES 
('BNBUSDT', 300.00, 2.50, 310.00, 295.00, 1500000.00);
```

## 🎨 Customization

### Change Colors
Edit `public/assets/css/style.css`:
```css
:root {
    --bg-primary: #1a2332;
    --accent-cyan: #00d9d9;
    /* Modify as needed */
}
```

### Change Logo
Edit `src/Views/home.php` and `dashboard.php`

### Add Features
- Create new controller in `src/Controllers/`
- Add route in `public/index.php`
- Create view in `src/Views/`

## 📱 Mobile Responsive

Built mobile-first with responsive design. Works on:
- ✅ Desktop (1920px+)
- ✅ Laptop (1024px+)
- ✅ Tablet (768px+)
- ✅ Mobile (320px+)

## 🚀 Performance Tips

1. Enable PHP OpCache
2. Use CDN for assets
3. Enable gzip compression
4. Optimize images
5. Add database indexes
6. Implement Redis caching

## 📞 Support

For issues:
1. Check Apache error logs
2. Enable PHP error reporting
3. Verify database connection
4. Test .htaccess rewrite rules
5. Check file permissions

## 🔄 Updates

To update market data:
```sql
UPDATE market_data 
SET last_price = 67000.00, change_24h = 3.5 
WHERE pair = 'BTCUSDT';
```

## 📝 License

Free to use for personal and commercial projects.

---

**Need Help?** Check README.md for detailed documentation.
