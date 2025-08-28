#!/bin/bash

# SSL Certificate Setup Script for Fortune Essence
set -e

DOMAIN=${1:-"your-domain.com"}
EMAIL=${2:-"admin@your-domain.com"}

echo "🔒 Setting up SSL certificates for $DOMAIN..."

# Install Certbot if not already installed
if ! command -v certbot &> /dev/null; then
    echo "📦 Installing Certbot..."
    sudo apt update
    sudo apt install -y certbot python3-certbot-nginx
fi

# Stop nginx temporarily
sudo systemctl stop nginx

# Obtain SSL certificate
echo "📜 Obtaining SSL certificate from Let's Encrypt..."
sudo certbot certonly --standalone \
    --email $EMAIL \
    --agree-tos \
    --no-eff-email \
    -d $DOMAIN \
    -d www.$DOMAIN

# Create SSL directory
sudo mkdir -p /etc/nginx/ssl

# Copy certificates to nginx directory
sudo cp /etc/letsencrypt/live/$DOMAIN/fullchain.pem /etc/nginx/ssl/cert.pem
sudo cp /etc/letsencrypt/live/$DOMAIN/privkey.pem /etc/nginx/ssl/key.pem

# Set proper permissions
sudo chown root:root /etc/nginx/ssl/*
sudo chmod 600 /etc/nginx/ssl/*

# Update nginx configuration with actual domain
sed -i "s/your-domain.com/$DOMAIN/g" nginx.conf

# Start nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Set up automatic renewal
echo "🔄 Setting up automatic certificate renewal..."
(crontab -l 2>/dev/null; echo "0 12 * * * /usr/bin/certbot renew --quiet --deploy-hook 'systemctl reload nginx'") | crontab -

echo "✅ SSL setup completed successfully!"
echo "🔒 Your site is now secured with HTTPS"
echo "📅 Certificates will auto-renew every 90 days"
