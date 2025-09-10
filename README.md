# 🛒 Marketplace API (Jiji.com.et Style)

A comprehensive, production-ready marketplace API built with Node.js, Express, and MongoDB. This API provides complete functionality for a classified ads marketplace where users can browse products, contact sellers, and pay for seller subscriptions - just like Jiji.com.et!

## ✨ Features

### 🔐 Authentication & Authorization
- Session-based authentication with Passport.js
- Role-based access control (User, Seller, Admin)
- Password hashing with bcrypt
- Phone and location verification

### 🏠 Marketplace Listings
- Complete product listings with images
- Location-based search and filtering
- Price negotiation support
- Product condition tracking
- Contact information management
- Featured and urgent listings
- Auto-expiring listings (30 days)

### 💬 Real-time Messaging
- Direct buyer-seller communication
- Conversation management
- Message history
- Unread message tracking
- File attachments support

### 💳 Seller Subscriptions
- Three subscription tiers (Basic, Premium, Enterprise)
- Stripe payment integration
- Subscription management
- Feature-based access control
- Auto-renewal support

### 🔍 Advanced Search & Filtering
- Location-based search
- Category and subcategory filtering
- Price range filtering
- Condition filtering
- Text search in titles and descriptions
- Featured and urgent listings

### 📊 Seller Dashboard
- Listing management
- Analytics and insights
- Conversation management
- Subscription details
- Performance metrics

### 🔒 Security Features
- CORS protection
- Rate limiting
- Helmet security headers
- Input validation
- XSS protection
- SQL injection prevention
- Secure file uploads

### 📊 Monitoring & Logging
- Winston logging system
- Request/response logging
- Error tracking
- Performance monitoring

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ecommerce-websiteexpress
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file in the root directory:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost/expresscommerce
SESSION_SECRET=your_super_secure_session_secret_here
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser**
Visit `http://localhost:3000` to see the marketplace in action!

## 🎨 Frontend Features

### Modern UI/UX
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Tailwind CSS** - Beautiful, modern styling
- **Alpine.js** - Reactive frontend with minimal JavaScript
- **HTMX** - Dynamic content loading without page refreshes

### User Interface
- **Homepage** - Hero section with call-to-action buttons
- **Product Listings** - Grid view with filters and search
- **Product Details** - Detailed view with seller information
- **Messaging System** - Real-time communication interface
- **Seller Dashboard** - Complete analytics and management
- **Categories Page** - Browse by category and subcategory

### Interactive Features
- **Real-time Search** - Instant search with filters
- **Product Filtering** - By category, location, price, condition
- **Like/Unlike Products** - Save favorite items
- **Contact Sellers** - Direct messaging system
- **Create Listings** - Easy product posting
- **Dashboard Analytics** - Track performance and engagement

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### Authentication
The API uses session-based authentication. Users must be logged in to access protected endpoints.

### Key Endpoints

#### User Management
- `POST /api/user/register` - Register new user
- `POST /api/user/auth/login` - Login user
- `GET /api/user/auth/logout` - Logout user
- `GET /api/user/auth/check` - Check authentication status

#### Product Management
- `GET /api/products` - Get all products (with pagination, search, filtering)
- `GET /api/products/:slug` - Get product by slug
- `POST /api/products` - Create product (seller only)
- `PATCH /api/products/:slug` - Update product (seller only)
- `DELETE /api/products/:slug` - Delete product (seller only)

#### Shopping Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PATCH /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

#### Order Management
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PATCH /api/orders/:id/status` - Update order status (admin only)

#### Payment Processing
- `POST /api/payments/create-intent` - Create Stripe payment intent
- `POST /api/payments/confirm` - Confirm payment
- `POST /api/payments/refund` - Create refund (admin only)

For complete API documentation, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## 🧪 Testing

Run the test suite:
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🏗️ Project Structure

```
src/
├── index.js                 # Main application entry point
├── config.js               # Configuration management
├── middleware/
│   ├── errorHandler.js     # Global error handling
│   └── role.js            # Role-based access control
├── mongoose/
│   ├── connection.js       # Database connection
│   └── schemas/
│       ├── user.js        # User schema
│       ├── products.js    # Product schema
│       ├── cart.js        # Cart schema
│       └── order.js       # Order schema
├── routes/
│   ├── users.js           # User routes
│   ├── products.js        # Product routes
│   ├── cart.js            # Cart routes
│   ├── orders.js          # Order routes
│   └── payments.js        # Payment routes
├── services/
│   ├── paymentService.js  # Stripe integration
│   └── emailService.js    # Email notifications
├── strategies/
│   └── localstrategy.js   # Passport local strategy
└── utils/
    ├── helpers.js         # Utility functions
    ├── logger.js          # Logging configuration
    ├── middlewares.js     # Custom middleware
    ├── upload.js          # File upload configuration
    └── validationschemas.js # Input validation schemas
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost/expresscommerce |
| `SESSION_SECRET` | Session secret key | - |
| `CORS_ORIGIN` | CORS allowed origin | http://localhost:3000 |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window | 900000 |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | 100 |
| `EMAIL_HOST` | SMTP host | smtp.gmail.com |
| `EMAIL_PORT` | SMTP port | 587 |
| `EMAIL_USER` | SMTP username | - |
| `EMAIL_PASS` | SMTP password | - |
| `STRIPE_SECRET_KEY` | Stripe secret key | - |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | - |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | - |

## 🚀 Deployment

### Production Checklist

1. **Environment Variables**
   - Set all required environment variables
   - Use strong, unique secrets
   - Configure production database

2. **Security**
   - Enable HTTPS
   - Configure CORS for production domain
   - Set up proper rate limiting
   - Enable Helmet security headers

3. **Database**
   - Set up MongoDB Atlas or production MongoDB
   - Configure connection pooling
   - Set up database backups

4. **Monitoring**
   - Set up logging aggregation
   - Configure error tracking
   - Set up performance monitoring

5. **Email Service**
   - Configure production SMTP service
   - Set up email templates
   - Test email delivery

6. **Payment Processing**
   - Switch to live Stripe keys
   - Configure webhook endpoints
   - Test payment flows

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation
- Review the test files for usage examples

## 🔄 Changelog

### v1.0.0
- Initial release
- Complete ecommerce functionality
- User authentication and authorization
- Product management
- Shopping cart
- Order processing
- Payment integration
- Email notifications
- Security features
- Comprehensive testing
- API documentation

---

**Built with ❤️ using Node.js, Express, and MongoDB**
