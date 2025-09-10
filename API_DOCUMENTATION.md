# Ecommerce API Documentation

## Overview
This is a comprehensive ecommerce API built with Node.js, Express, and MongoDB. It provides full functionality for user management, product catalog, shopping cart, order processing, and payment integration.

## Base URL
```
http://localhost:3000
```

## Authentication
The API uses session-based authentication with Passport.js. Users must be logged in to access protected endpoints.

## API Endpoints

### Health Check
- **GET** `/api/health` - Check API status

### User Management

#### Authentication
- **POST** `/api/user/register` - Register new user
- **POST** `/api/user/auth/login` - Login user
- **GET** `/api/user/auth/logout` - Logout user
- **GET** `/api/user/auth/check` - Check authentication status

#### User Profile
- **POST** `/api/user/profile/image` - Upload profile image

#### Admin User Management
- **GET** `/api/users` - Get all users (admin only)
- **GET** `/api/users/:username` - Get user by username (admin only)
- **DELETE** `/api/users/:username` - Delete user (admin only)

### Product Management

#### Public Product Endpoints
- **GET** `/api/products` - Get all products with pagination and search
- **GET** `/api/products/:slug` - Get product by slug
- **GET** `/api/products/category/:category` - Get products by category

#### Seller Product Management
- **POST** `/api/products` - Create new product (seller with active subscription)
- **PATCH** `/api/products/:slug` - Update product (seller with active subscription)
- **DELETE** `/api/products/:slug` - Delete product (seller with active subscription)

### Shopping Cart

- **GET** `/api/cart` - Get user's cart
- **POST** `/api/cart/add` - Add item to cart
- **PATCH** `/api/cart/update` - Update item quantity in cart
- **DELETE** `/api/cart/remove` - Remove item from cart
- **DELETE** `/api/cart/clear` - Clear entire cart
- **GET** `/api/cart/count` - Get cart item count

### Order Management

#### Customer Orders
- **POST** `/api/orders` - Create new order
- **GET** `/api/orders` - Get user's orders
- **GET** `/api/orders/:id` - Get single order

#### Admin Order Management
- **PATCH** `/api/orders/:id/status` - Update order status (admin only)
- **GET** `/api/admin/orders` - Get all orders (admin only)
- **GET** `/api/admin/orders/stats` - Get order statistics (admin only)

### Payment Processing

- **POST** `/api/payments/create-intent` - Create Stripe payment intent
- **POST** `/api/payments/confirm` - Confirm payment
- **POST** `/api/payments/refund` - Create refund (admin only)
- **POST** `/api/payments/webhook` - Stripe webhook handler
- **GET** `/api/payments/methods` - Get user's payment methods

## Request/Response Examples

### User Registration
```json
POST /api/user/register
{
  "username": "johndoe",
  "nickname": "John Doe",
  "password": "password123"
}
```

### Product Creation
```json
POST /api/products
{
  "name": "Wireless Headphones",
  "slug": "wireless-headphones",
  "description": "High-quality wireless headphones with noise cancellation",
  "price": 199.99,
  "category": "electronics",
  "stock": 50
}
```

### Add to Cart
```json
POST /api/cart/add
{
  "productId": "60f7b3b3b3b3b3b3b3b3b3b3",
  "quantity": 2
}
```

### Create Order
```json
POST /api/orders
{
  "shippingAddress": {
    "firstName": "John",
    "lastName": "Doe",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "phone": "+1234567890"
  },
  "paymentMethod": "stripe",
  "notes": "Please deliver during business hours"
}
```

## Query Parameters

### Product Listing
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `category` - Filter by category
- `search` - Search in name and description
- `sort` - Sort by field (price, name, createdAt)

### Order Listing
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `status` - Filter by order status

## Response Format

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error information"
}
```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## User Roles

- **user** - Basic user, can browse and purchase
- **seller** - Can create and manage products (requires active subscription)
- **admin** - Full access to all features

## Order Statuses

- `pending` - Order created, awaiting payment
- `processing` - Payment confirmed, order being prepared
- `shipped` - Order shipped with tracking number
- `delivered` - Order delivered to customer
- `cancelled` - Order cancelled

## Environment Variables

Create a `.env` file with the following variables:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost/expresscommerce
SESSION_SECRET=your_session_secret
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

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables (see above)

3. Start the server:
```bash
npm run dev
```

## Features

- ✅ User authentication and authorization
- ✅ Product management with image uploads
- ✅ Shopping cart functionality
- ✅ Order management system
- ✅ Payment integration with Stripe
- ✅ Email notifications
- ✅ Search and pagination
- ✅ Role-based access control
- ✅ Security middleware (CORS, Helmet, Rate Limiting)
- ✅ Comprehensive error handling
- ✅ Logging system
- ✅ File upload handling
- ✅ Database optimization

## Security Features

- Password hashing with bcrypt
- Session-based authentication
- CORS protection
- Rate limiting
- Input validation
- SQL injection prevention
- XSS protection
- CSRF protection
- Secure file uploads
