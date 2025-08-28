# Fortune Essence - DigitalOcean Deployment Guide

## 🌊 DigitalOcean Configuration Complete

Your Fortune Essence e-commerce platform is now fully configured for DigitalOcean deployment with optimized settings for their services.

## 📋 DigitalOcean Services Setup

### 1. **Create DigitalOcean Droplet**
```bash
# Recommended Droplet Configuration:
- Image: Ubuntu 22.04 LTS
- Plan: Basic ($24/month)
  - 4GB RAM / 2 vCPUs
  - 80GB SSD Disk
  - 4TB Transfer
- Region: Choose closest to your customers
- Additional Options:
  ✅ Monitoring
  ✅ IPv6
  ✅ Backups (+20% cost)
```

### 2. **Create Managed MySQL Database**
```bash
# Database Configuration:
- Engine: MySQL 8
- Plan: Basic ($15/month)
  - 1GB RAM
  - 1 vCPU  
  - 10GB Storage
- Region: Same as Droplet
- Options:
  ✅ Automatic Backups
  ✅ SSL Encryption
```

### 3. **Create DigitalOcean Spaces (CDN)**
```bash
# Spaces Configuration:
- Name: fortune-essence-images
- Region: Same as Droplet
- CDN: Enable ($1/month)
- Access: Restrict File Listing
```

## 🚀 Deployment Steps

### Step 1: Initial Server Setup
```bash
# SSH into your Droplet
ssh root@your-droplet-ip

# Run initial setup
curl -sSL https://raw.githubusercontent.com/your-repo/FortuneEssence_2/main/scripts/digitalocean-setup.sh | bash
```

### Step 2: Deploy Application
```bash
# Clone repository
cd /var/www/fortune-essence
git clone https://github.com/your-repo/FortuneEssence_2.git .

# Configure environment
cp .env.example .env
nano .env  # Configure with DigitalOcean values

# Deploy
npm run deploy
```

### Step 3: Configure SSL
```bash
# Setup SSL with Let's Encrypt
npm run ssl-setup your-domain.com admin@your-domain.com
```

## ⚙️ Environment Configuration

### Database Settings (from DigitalOcean Console)
```env
DB_HOST=db-mysql-nyc3-12345-do-user-123456-0.b.db.ondigitalocean.com
DB_USER=doadmin
DB_PASSWORD=your_generated_password
DB_NAME=fortune_essence
DB_PORT=25060
DB_SSL=true
DB_CA_CERT=/var/www/fortune-essence/ca-certificate.crt
```

### DigitalOcean Spaces Settings
```env
DO_SPACES_KEY=your_spaces_access_key
DO_SPACES_SECRET=your_spaces_secret_key
DO_SPACES_ENDPOINT=nyc3.digitaloceanspaces.com
DO_SPACES_BUCKET=fortune-essence-images
DO_SPACES_REGION=nyc3
DO_SPACES_CDN_ENDPOINT=https://fortune-essence-images.nyc3.cdn.digitaloceanspaces.com
```

## 🔧 DigitalOcean Optimizations

### Performance Features Enabled:
- **Gzip Compression**: Reduces bandwidth usage
- **CDN Integration**: Fast global content delivery
- **Connection Pooling**: Optimized database connections
- **SSL Termination**: Handled by Nginx
- **Static File Caching**: 1-year cache for images

### Security Features:
- **Managed Database SSL**: Encrypted connections
- **UFW Firewall**: Only necessary ports open
- **Rate Limiting**: Protection against abuse
- **Security Headers**: Full OWASP compliance
- **Automatic Backups**: Database and Droplet backups

## 💰 Cost Breakdown

### Monthly Costs:
- **Droplet (4GB)**: $24/month
- **Managed MySQL**: $15/month
- **Spaces + CDN**: $5/month
- **Backups**: ~$5/month
- **Total**: ~$49/month

### Cost Optimization Tips:
- Start with 2GB Droplet ($12/month) for testing
- Use Spaces CDN to reduce bandwidth costs
- Enable monitoring to optimize resource usage
- Scale up only when needed

## 📊 Monitoring & Maintenance

### Built-in Monitoring:
```bash
# Application monitoring
pm2 monit

# Server resources
htop

# Database connections
mysql -h $DB_HOST -P $DB_PORT -u $DB_USER -p -e "SHOW PROCESSLIST;"

# Nginx status
sudo systemctl status nginx
```

### Log Locations:
- **Application**: `/var/log/pm2/fortune-essence.log`
- **Nginx Access**: `/var/log/nginx/access.log`
- **Nginx Error**: `/var/log/nginx/error.log`
- **System**: `/var/log/syslog`

## 🔄 Backup Strategy

### Automated Backups:
- **Database**: Daily automated backups (7-day retention)
- **Droplet**: Weekly snapshots via DigitalOcean
- **Code**: Git repository backup
- **Spaces**: Versioning enabled for images

### Manual Backup Commands:
```bash
# Database backup
mysqldump -h $DB_HOST -P $DB_PORT -u $DB_USER -p$DB_PASSWORD $DB_NAME > backup_$(date +%Y%m%d).sql

# Application backup
tar -czf fortune-essence-$(date +%Y%m%d).tar.gz /var/www/fortune-essence
```

## 🚨 Troubleshooting

### Common Issues:

#### Database Connection Errors:
```bash
# Test database connection
mysql -h $DB_HOST -P $DB_PORT -u $DB_USER -p

# Check CA certificate
ls -la /var/www/fortune-essence/ca-certificate.crt
```

#### SSL Certificate Issues:
```bash
# Check certificate status
sudo certbot certificates

# Renew certificates
sudo certbot renew --dry-run
```

#### Performance Issues:
```bash
# Check server resources
free -h
df -h
pm2 monit

# Restart services
pm2 restart fortune-essence
sudo systemctl restart nginx
```

## 📞 Support Resources

- **DigitalOcean Docs**: https://docs.digitalocean.com/
- **Community**: https://www.digitalocean.com/community
- **Status Page**: https://status.digitalocean.com/
- **Support**: Available 24/7 via ticket system

---

**🎉 Your Fortune Essence store is now optimized for DigitalOcean!**

The platform leverages DigitalOcean's managed services for maximum reliability and performance while maintaining cost-effectiveness for your essential oils business.
