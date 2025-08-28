# Fortune Essence - Cloud Deployment Guide

## 🚀 Production Deployment Checklist

### Pre-Deployment Setup

1. **Environment Configuration**
   ```bash
   cp .env.example .env
   # Configure all production values in .env
   ```

2. **Required Environment Variables**
   - `DB_HOST` - Your cloud database host
   - `DB_USER` - Database username
   - `DB_PASSWORD` - Strong database password
   - `JWT_SECRET` - 64+ character random string
   - `NEXTAUTH_URL` - Your production domain (https://your-domain.com)
   - `STRIPE_PUBLISHABLE_KEY` - Live Stripe key (pk_live_...)
   - `STRIPE_SECRET_KEY` - Live Stripe secret (sk_live_...)
   - `SITE_URL` - Your production domain

### Cloud Server Requirements

- **OS**: Ubuntu 20.04+ or CentOS 8+
- **RAM**: Minimum 2GB (4GB recommended)
- **Storage**: Minimum 20GB SSD
- **Node.js**: Version 18+
- **MySQL**: Version 8.0+
- **Nginx**: Latest stable version

### Deployment Methods

#### Method 1: Direct Deployment

1. **Install Dependencies**
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Install PM2
   sudo npm install -g pm2

   # Install Nginx
   sudo apt update
   sudo apt install nginx
   ```

2. **Deploy Application**
   ```bash
   # Clone repository
   git clone <your-repo-url>
   cd FortuneEssence_2

   # Run deployment script
   npm run deploy
   ```

3. **Setup SSL**
   ```bash
   npm run ssl-setup your-domain.com admin@your-domain.com
   ```

#### Method 2: Docker Deployment

1. **Install Docker**
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   sudo usermod -aG docker $USER
   ```

2. **Deploy with Docker Compose**
   ```bash
   docker-compose up -d
   ```

### Database Setup

1. **Cloud Database Options**
   - AWS RDS MySQL
   - Google Cloud SQL
   - DigitalOcean Managed Database
   - Azure Database for MySQL

2. **Connection Configuration**
   ```env
   DB_HOST=your-cloud-db-host.com
   DB_PORT=3306
   DB_SSL=true
   DB_CONNECTION_LIMIT=10
   ```

### Security Configuration

1. **Firewall Setup**
   ```bash
   sudo ufw enable
   sudo ufw allow ssh
   sudo ufw allow 80
   sudo ufw allow 443
   ```

2. **SSL Certificate**
   - Use Let's Encrypt (free)
   - Configure auto-renewal
   - Update nginx configuration

3. **Environment Security**
   - Never commit .env files
   - Use strong passwords (20+ characters)
   - Enable 2FA on all services
   - Regular security updates

### Stripe Configuration

1. **Webhook Setup**
   - URL: `https://your-domain.com/api/stripe/webhook`
   - Events: `payment_intent.succeeded`, `payment_intent.payment_failed`
   - Copy webhook secret to `STRIPE_WEBHOOK_SECRET`

2. **Test Payment Flow**
   - Use Stripe test cards in development
   - Switch to live keys for production
   - Test complete checkout process

### Monitoring & Maintenance

1. **Application Monitoring**
   ```bash
   # View logs
   pm2 logs fortune-essence

   # Monitor performance
   pm2 monit

   # Restart application
   pm2 restart fortune-essence
   ```

2. **Database Monitoring**
   - Monitor connection pool usage
   - Set up automated backups
   - Monitor query performance

3. **Server Monitoring**
   - CPU and memory usage
   - Disk space
   - Network traffic
   - SSL certificate expiry

### Backup Strategy

1. **Database Backups**
   ```bash
   # Daily automated backup
   mysqldump -h $DB_HOST -u $DB_USER -p$DB_PASSWORD $DB_NAME > backup_$(date +%Y%m%d).sql
   ```

2. **Application Backups**
   - Code repository (Git)
   - Environment configuration
   - SSL certificates
   - Static assets

### Performance Optimization

1. **Nginx Configuration**
   - Gzip compression enabled
   - Static file caching
   - Rate limiting configured

2. **Application Optimization**
   - Image optimization
   - Database query optimization
   - CDN for static assets

3. **Database Optimization**
   - Proper indexing
   - Connection pooling
   - Query caching

### Troubleshooting

#### Common Issues

1. **Database Connection Errors**
   - Check firewall rules
   - Verify SSL configuration
   - Test connection credentials

2. **SSL Certificate Issues**
   - Verify domain DNS
   - Check certificate expiry
   - Restart nginx after renewal

3. **Payment Processing Errors**
   - Verify Stripe webhook URL
   - Check webhook secret
   - Monitor Stripe dashboard

#### Log Locations

- Application: `/var/log/pm2/fortune-essence.log`
- Nginx: `/var/log/nginx/error.log`
- System: `/var/log/syslog`

### Support

For deployment support:
- Email: admin@fortuneessence.com
- Documentation: Check README.md
- Logs: Always include relevant log files

---

**⚠️ Important Security Notes:**
- Change default admin password immediately
- Use strong, unique passwords for all services
- Enable automatic security updates
- Regular security audits recommended
