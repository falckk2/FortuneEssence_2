#!/bin/bash

# DigitalOcean Initial Server Setup for Fortune Essence
set -e

echo "🌊 Setting up DigitalOcean Droplet for Fortune Essence..."

# Get server info
DROPLET_IP=$(curl -s http://169.254.169.254/metadata/v1/interfaces/public/0/ipv4/address)
echo "📍 Droplet IP: $DROPLET_IP"

# Create application directory
sudo mkdir -p /var/www/fortune-essence
sudo chown $USER:$USER /var/www/fortune-essence

# Install essential packages
echo "📦 Installing essential packages..."
sudo apt update
sudo apt install -y curl wget git unzip software-properties-common

# Install Node.js 18
echo "📦 Installing Node.js 18..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
echo "📦 Installing PM2..."
sudo npm install -g pm2

# Install Nginx
echo "📦 Installing Nginx..."
sudo apt install -y nginx
sudo systemctl enable nginx
sudo systemctl start nginx

# Configure swap (recommended for 2GB+ droplets)
if [ ! -f /swapfile ]; then
    echo "💾 Setting up swap file..."
    sudo fallocate -l 2G /swapfile
    sudo chmod 600 /swapfile
    sudo mkswap /swapfile
    sudo swapon /swapfile
    echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
fi

# Configure UFW firewall
echo "🔥 Configuring firewall..."
sudo ufw --force enable
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'

# Create log directories
sudo mkdir -p /var/log/pm2
sudo chown $USER:$USER /var/log/pm2

# Download DigitalOcean CA certificate
echo "🔒 Downloading DigitalOcean CA certificate..."
curl -o /var/www/fortune-essence/ca-certificate.crt https://raw.githubusercontent.com/digitalocean/sample-functions-nodejs-helloworld/main/packages/sample/helloworld/ca-certificate.crt

# Set up logrotate for application logs
sudo tee /etc/logrotate.d/fortune-essence > /dev/null <<EOF
/var/log/pm2/*.log {
    daily
    missingok
    rotate 52
    compress
    notifempty
    create 644 $USER $USER
    postrotate
        pm2 reloadLogs
    endscript
}
EOF

echo "✅ DigitalOcean Droplet setup completed!"
echo ""
echo "📋 Next steps:"
echo "1. Clone your repository to /var/www/fortune-essence"
echo "2. Configure your .env file with DigitalOcean services"
echo "3. Run the deployment script"
echo ""
echo "🔧 Server Details:"
echo "   IP Address: $DROPLET_IP"
echo "   Node.js: $(node --version)"
echo "   NPM: $(npm --version)"
echo "   PM2: $(pm2 --version)"
echo "   Nginx: $(nginx -v 2>&1)"
