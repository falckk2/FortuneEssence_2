#!/bin/bash

# Fortune Essence DigitalOcean Deployment Script
set -e

echo "🚀 Starting Fortune Essence deployment on DigitalOcean..."

# Update system packages
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Node.js 18 if not present
if ! command -v node &> /dev/null; then
    echo "📦 Installing Node.js 18..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

# Install PM2 globally if not present
if ! command -v pm2 &> /dev/null; then
    echo "📦 Installing PM2..."
    sudo npm install -g pm2
fi

# Install Nginx if not present
if ! command -v nginx &> /dev/null; then
    echo "📦 Installing Nginx..."
    sudo apt install -y nginx
    sudo systemctl enable nginx
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Please copy .env.example to .env and configure it."
    echo "📝 Required DigitalOcean configurations:"
    echo "   - DB_HOST: Your DigitalOcean Managed MySQL host"
    echo "   - DB_PORT: Usually 25060 for managed databases"
    echo "   - DO_SPACES_*: DigitalOcean Spaces configuration"
    exit 1
fi

# Download DigitalOcean CA certificate for database
echo "🔒 Downloading DigitalOcean CA certificate..."
curl -o ca-certificate.crt https://raw.githubusercontent.com/digitalocean/sample-functions-nodejs-helloworld/main/packages/sample/helloworld/ca-certificate.crt

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --only=production

# Build the application
echo "🔨 Building application..."
npm run build

# Run database migrations
echo "🗄️ Running database migrations..."
npm run db:migrate

# Seed database (only if needed)
read -p "Do you want to seed the database with initial data? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🌱 Seeding database..."
    npm run db:seed
fi

# Configure Nginx
echo "🔧 Configuring Nginx..."
sudo cp nginx.conf /etc/nginx/sites-available/fortune-essence
sudo ln -sf /etc/nginx/sites-available/fortune-essence /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t

# Configure firewall
echo "🔥 Configuring UFW firewall..."
sudo ufw --force enable
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'

# Start the application with PM2
echo "🚀 Starting application with PM2..."
pm2 start ecosystem.config.js --env production

# Save PM2 configuration and setup startup
pm2 save
sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u $USER --hp $HOME

# Start Nginx
sudo systemctl restart nginx

echo "✅ DigitalOcean deployment completed successfully!"
echo "🌐 Your Fortune Essence store is now running in production mode."
echo ""
echo "📋 Next steps:"
echo "1. Point your domain DNS to this Droplet's IP address"
echo "2. Run: npm run ssl-setup your-domain.com admin@your-domain.com"
echo "3. Configure Stripe webhooks: https://your-domain.com/api/stripe/webhook"
echo "4. Set up DigitalOcean Spaces for product images"
echo "5. Test the complete checkout flow"
echo ""
echo "📊 Monitoring commands:"
echo "   pm2 logs fortune-essence    # View application logs"
echo "   pm2 monit                   # Monitor performance"
echo "   sudo nginx -t               # Test Nginx configuration"
echo "   sudo systemctl status nginx # Check Nginx status"
