#!/bin/bash
# ==============================================================================
# Khurram Car Deck (khurramcardeck.pk) - VPS Setup & Production Deployment Script
# ==============================================================================

set -e

echo "🚀 Starting Deployment for khurramcardeck.pk..."

# 1. Update and install Nginx & Certbot
echo "📦 Installing Nginx and Certbot..."
sudo apt update -y
sudo apt install -y nginx certbot python3-certbot-nginx

# 2. Create web root directory
echo "📁 Setting up /var/www/khurramcardeck.pk..."
sudo mkdir -p /var/www/khurramcardeck.pk
sudo chown -R $USER:$USER /var/www/khurramcardeck.pk
sudo chmod -R 755 /var/www/khurramcardeck.pk

# 3. Copy files to /var/www/khurramcardeck.pk (if running inside uploaded folder)
if [ -f "index.html" ]; then
    echo "📋 Copying website files..."
    cp -r index.html css js assets /var/www/khurramcardeck.pk/
fi

# 4. Configure Nginx Virtual Host
echo "⚙️ Configuring Nginx Virtual Host..."
if [ -f "nginx.conf" ]; then
    sudo cp nginx.conf /etc/nginx/sites-available/khurramcardeck.pk
else
    sudo bash -c 'cat > /etc/nginx/sites-available/khurramcardeck.pk << "EOF"
server {
    listen 80;
    listen [::]:80;
    server_name khurramcardeck.pk www.khurramcardeck.pk;

    root /var/www/khurramcardeck.pk;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(jpg|jpeg|png|gif|ico|css|js|webp|svg)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }
}
EOF'
fi

# 5. Enable site in Nginx
sudo ln -sf /etc/nginx/sites-available/khurramcardeck.pk /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# 6. Test Nginx and reload
echo "🔍 Testing Nginx configuration..."
sudo nginx -t
sudo systemctl reload nginx

# 7. Setup Free SSL Certificate (Let's Encrypt)
echo "🔒 Requesting SSL Certificate for khurramcardeck.pk..."
sudo certbot --nginx -d khurramcardeck.pk -d www.khurramcardeck.pk --non-interactive --agree-tos -m admin@khurramcardeck.pk --redirect || echo "⚠️ SSL setup skipped or DNS not yet pointing. You can run 'sudo certbot --nginx -d khurramcardeck.pk -d www.khurramcardeck.pk' once DNS is propagated."

echo "✅ Deployment Finished Successfully!"
echo "🌐 Your website is live at: https://khurramcardeck.pk"
