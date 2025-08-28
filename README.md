# Fortune Essence - Secure E-commerce Platform

A secure, commercial-grade Next.js e-commerce website for selling essential oils and aromatherapy products.

## 🚀 Features

### Security Features
- **Authentication**: Secure JWT-based authentication with bcrypt password hashing
- **Input Validation**: Comprehensive server-side validation using Joi
- **SQL Injection Protection**: Parameterized queries with mysql2
- **Rate Limiting**: Built-in rate limiting for API endpoints
- **Security Headers**: CSP, HSTS, and other security headers configured
- **CSRF Protection**: Cross-site request forgery protection
- **Secure Cookies**: HTTP-only, secure cookies for session management

### E-commerce Features
- **Product Management**: Full CRUD operations for products and categories
- **Shopping Cart**: Persistent cart with Zustand state management
- **Secure Payments**: Stripe integration for payment processing
- **Order Management**: Complete order lifecycle management
- **Inventory Tracking**: Real-time inventory updates
- **Admin Panel**: Secure admin interface for product management

### Design & UX
- **Responsive Design**: Mobile-first responsive design with Tailwind CSS
- **Fortune Essence Branding**: Cream/beige color scheme matching design prototype
- **Accessibility**: WCAG compliant design patterns
- **Performance**: Optimized images and lazy loading

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: MySQL with connection pooling
- **Authentication**: JWT, bcrypt
- **Payments**: Stripe
- **State Management**: Zustand
- **Validation**: Joi
- **Security**: Helmet, CORS, Rate limiting

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FortuneEssence_2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Fill in your environment variables:
   - Database credentials
   - JWT secret
   - Stripe keys
   - SMTP settings

4. **Set up MySQL database**
   ```bash
   # Create database and run migrations
   npm run db:migrate
   
   # Seed with initial data
   npm run db:seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## 🔧 Configuration

### Database Setup
The application uses MySQL. Configure your database connection in `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=fortune_essence
```

### Stripe Configuration
Set up your Stripe keys for payment processing:

```env
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Security Configuration
Generate secure secrets:

```env
JWT_SECRET=your_super_secure_jwt_secret_here
NEXTAUTH_SECRET=your_nextauth_secret_here
```

## 🗄 Database Schema

### Core Tables
- **customers**: User accounts and profiles
- **products**: Product catalog with categories
- **orders**: Order management and tracking
- **order_items**: Individual items within orders
- **categories**: Product categorization
- **sessions**: Secure session management
- **admin_users**: Admin user management

### Security Features
- Parameterized queries prevent SQL injection
- Password hashing with bcrypt (12 rounds)
- JWT tokens with expiration
- Session management with secure cookies

## 🔐 Security Measures

### Authentication & Authorization
- JWT-based authentication with secure token storage
- Password complexity requirements
- Rate limiting on authentication endpoints
- Secure session management

### Data Protection
- Input validation and sanitization
- SQL injection prevention
- XSS protection with CSP headers
- CSRF protection
- Secure HTTP headers (HSTS, X-Frame-Options, etc.)

### API Security
- Rate limiting on all endpoints
- Request validation with Joi schemas
- Error handling without information leakage
- Secure CORS configuration

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - List products with filtering
- `GET /api/products/[slug]` - Get single product

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders

### Payments
- `POST /api/stripe/webhook` - Stripe webhook handler

## 🎨 Design System

### Colors
- **Cream**: Primary brand colors (#f4f2ed, #e8c547, etc.)
- **Beige**: Secondary colors (#faf9f7, #b5a082, etc.)
- **Lavender**: Accent colors (#a78bfa, #8b5cf6, etc.)

### Components
- Reusable UI components with consistent styling
- Responsive design patterns
- Accessible form controls
- Loading states and error handling

## 🚀 Deployment

### Production Setup
1. Set `NODE_ENV=production` in environment
2. Configure production database
3. Set up SSL certificates
4. Configure Stripe webhook endpoints
5. Set secure session cookies

### Security Checklist
- [ ] All environment variables configured
- [ ] Database secured with proper credentials
- [ ] SSL/TLS enabled
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] Input validation active
- [ ] Error logging configured

## 🧪 Testing

Run the application locally:
```bash
npm run dev
```

Default admin credentials (change immediately):
- Email: admin@fortuneessence.com
- Password: admin123

## 📄 License

This project is proprietary software for Fortune Essence.

## 🤝 Support

For support and questions, contact: info@fortuneessence.com

---

**Note**: This is a production-ready e-commerce platform with enterprise-level security features. All security measures have been implemented following industry best practices.
