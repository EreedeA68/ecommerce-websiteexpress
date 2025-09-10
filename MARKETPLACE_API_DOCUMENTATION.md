# 🛒 Marketplace API Documentation (Jiji.com.et Style)

## Overview
This is a comprehensive marketplace API built like Jiji.com.et, where users can browse products, contact sellers, and pay for seller subscriptions. It's a classified ads marketplace platform with real-time messaging and subscription-based seller features.

## Base URL
```
http://localhost:3000
```

## Key Features
- **User Registration & Authentication** with location and phone verification
- **Product Listings** with images, location, contact info, and condition
- **Real-time Messaging** between buyers and sellers
- **Seller Subscriptions** with different tiers (Basic, Premium, Enterprise)
- **Advanced Search & Filtering** by location, category, price, condition
- **Seller Dashboard** with analytics and listing management
- **Payment Integration** with Stripe for subscriptions

## API Endpoints

### 🔐 Authentication & User Management

#### User Registration
```http
POST /api/user/register
Content-Type: application/json

{
  "username": "johndoe",
  "nickname": "John Doe",
  "password": "password123",
  "phone": "+251912345678",
  "location": {
    "city": "Addis Ababa",
    "region": "Addis Ababa",
    "address": "Bole, near airport"
  }
}
```

#### User Login
```http
POST /api/user/auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "password123"
}
```

#### Check Authentication
```http
GET /api/user/auth/check
```

### 🏠 Product Listings

#### Get All Products (Marketplace Feed)
```http
GET /api/products?page=1&limit=20&category=electronics&city=Addis Ababa&minPrice=100&maxPrice=1000&search=iphone&sort=createdAt&featured=true&urgent=true
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)
- `category` - Filter by category
- `subcategory` - Filter by subcategory
- `city` - Filter by city
- `region` - Filter by region
- `condition` - Filter by condition (new, like-new, good, fair, poor)
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `search` - Search in title, description, and tags
- `sort` - Sort by (createdAt, price, title, views, likes)
- `featured` - Show only featured listings
- `urgent` - Show only urgent listings

#### Get Single Product
```http
GET /api/products/iphone-13-pro-max-128gb
```

#### Create Product Listing (Seller Only)
```http
POST /api/products
Content-Type: application/json
Authorization: Required

{
  "title": "iPhone 13 Pro Max 128GB",
  "slug": "iphone-13-pro-max-128gb",
  "description": "Excellent condition iPhone 13 Pro Max, barely used, comes with original box and charger",
  "price": 45000,
  "priceNegotiable": true,
  "condition": "like-new",
  "location": {
    "city": "Addis Ababa",
    "region": "Addis Ababa",
    "address": "Bole, near airport",
    "coordinates": {
      "lat": 8.9806,
      "lng": 38.7578
    }
  },
  "contactInfo": {
    "phone": "+251912345678",
    "email": "john@example.com",
    "whatsapp": "+251912345678",
    "preferredContact": "phone"
  },
  "category": "electronics",
  "subcategory": "smartphones",
  "tags": ["iphone", "apple", "smartphone", "mobile"]
}
```

#### Like a Product
```http
POST /api/products/iphone-13-pro-max-128gb/like
Authorization: Required
```

#### Mark Product as Sold
```http
POST /api/products/iphone-13-pro-max-128gb/sold
Authorization: Required
```

#### Renew Product Listing
```http
POST /api/products/iphone-13-pro-max-128gb/renew
Content-Type: application/json
Authorization: Required

{
  "days": 30
}
```

#### Feature Product (Premium Subscription Required)
```http
POST /api/products/iphone-13-pro-max-128gb/feature
Content-Type: application/json
Authorization: Required

{
  "days": 7
}
```

#### Make Product Urgent (Premium Subscription Required)
```http
POST /api/products/iphone-13-pro-max-128gb/urgent
Content-Type: application/json
Authorization: Required

{
  "days": 3
}
```

### 💬 Messaging System

#### Get or Create Conversation
```http
POST /api/messages/conversation
Content-Type: application/json
Authorization: Required

{
  "productId": "60f7b3b3b3b3b3b3b3b3b3b3",
  "sellerId": "60f7b3b3b3b3b3b3b3b3b3b4"
}
```

#### Get User's Conversations
```http
GET /api/messages/conversations?page=1&limit=20
Authorization: Required
```

#### Get Messages in Conversation
```http
GET /api/messages/conversation/60f7b3b3b3b3b3b3b3b3b3b5?page=1&limit=50
Authorization: Required
```

#### Send Message
```http
POST /api/messages/send
Content-Type: application/json
Authorization: Required

{
  "conversationId": "60f7b3b3b3b3b3b3b3b3b3b5",
  "content": "Is this still available?",
  "messageType": "text",
  "attachments": []
}
```

#### Mark Message as Read
```http
PATCH /api/messages/60f7b3b3b3b3b3b3b3b3b3b6/read
Authorization: Required
```

#### Get Unread Message Count
```http
GET /api/messages/unread-count
Authorization: Required
```

### 💳 Subscription Management

#### Get Available Subscription Plans
```http
GET /api/subscriptions/plans
```

**Response:**
```json
{
  "success": true,
  "plans": {
    "basic": {
      "name": "Basic",
      "price": 50,
      "duration": 30,
      "features": {
        "maxListings": 10,
        "canFeature": false,
        "canUrgent": false,
        "prioritySupport": false,
        "analytics": false,
        "bulkUpload": false
      }
    },
    "premium": {
      "name": "Premium",
      "price": 150,
      "duration": 30,
      "features": {
        "maxListings": 50,
        "canFeature": true,
        "canUrgent": true,
        "prioritySupport": true,
        "analytics": true,
        "bulkUpload": false
      }
    },
    "enterprise": {
      "name": "Enterprise",
      "price": 300,
      "duration": 30,
      "features": {
        "maxListings": -1,
        "canFeature": true,
        "canUrgent": true,
        "prioritySupport": true,
        "analytics": true,
        "bulkUpload": true
      }
    }
  }
}
```

#### Create Subscription
```http
POST /api/subscriptions/create
Content-Type: application/json
Authorization: Required

{
  "plan": "premium",
  "paymentMethod": "stripe"
}
```

#### Confirm Subscription Payment
```http
POST /api/subscriptions/confirm
Content-Type: application/json
Authorization: Required

{
  "paymentIntentId": "pi_1234567890",
  "subscriptionId": "60f7b3b3b3b3b3b3b3b3b3b7"
}
```

#### Get Current Subscription
```http
GET /api/subscriptions/current
Authorization: Required
```

#### Get Subscription History
```http
GET /api/subscriptions/history?page=1&limit=10
Authorization: Required
```

#### Cancel Subscription
```http
POST /api/subscriptions/60f7b3b3b3b3b3b3b3b3b3b7/cancel
Authorization: Required
```

### 📊 Seller Dashboard

#### Get Dashboard Overview
```http
GET /api/dashboard/overview
Authorization: Required
```

#### Get Seller's Listings
```http
GET /api/dashboard/listings?page=1&limit=20&status=active&category=electronics&sort=createdAt&search=iphone
Authorization: Required
```

#### Get Seller's Conversations
```http
GET /api/dashboard/conversations?page=1&limit=20
Authorization: Required
```

#### Get Subscription Details
```http
GET /api/dashboard/subscription
Authorization: Required
```

#### Get Analytics
```http
GET /api/dashboard/analytics?period=30
Authorization: Required
```

#### Get Profile Stats
```http
GET /api/dashboard/profile-stats
Authorization: Required
```

## Data Models

### Product Schema
```json
{
  "title": "iPhone 13 Pro Max 128GB",
  "slug": "iphone-13-pro-max-128gb",
  "description": "Excellent condition iPhone...",
  "price": 45000,
  "priceNegotiable": true,
  "condition": "like-new",
  "location": {
    "city": "Addis Ababa",
    "region": "Addis Ababa",
    "address": "Bole, near airport",
    "coordinates": {
      "lat": 8.9806,
      "lng": 38.7578
    }
  },
  "contactInfo": {
    "phone": "+251912345678",
    "email": "john@example.com",
    "whatsapp": "+251912345678",
    "preferredContact": "phone"
  },
  "images": [
    {
      "public_id": "image1",
      "url": "/uploads/image1.jpg",
      "isPrimary": true
    }
  ],
  "category": "electronics",
  "subcategory": "smartphones",
  "tags": ["iphone", "apple", "smartphone"],
  "views": 150,
  "likes": 25,
  "isFeatured": false,
  "featuredUntil": null,
  "isUrgent": false,
  "urgentUntil": null,
  "status": "active",
  "expiresAt": "2024-02-15T00:00:00.000Z",
  "seller": "60f7b3b3b3b3b3b3b3b3b3b4",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### User Schema
```json
{
  "username": "johndoe",
  "nickname": "John Doe",
  "phone": "+251912345678",
  "location": {
    "city": "Addis Ababa",
    "region": "Addis Ababa",
    "address": "Bole, near airport",
    "coordinates": {
      "lat": 8.9806,
      "lng": 38.7578
    }
  },
  "isVerified": true,
  "verificationMethod": "phone",
  "rating": {
    "average": 4.5,
    "count": 25
  },
  "totalListings": 15,
  "activeListings": 8,
  "soldItems": 7,
  "joinedAt": "2024-01-01T00:00:00.000Z",
  "role": "user",
  "subscriptionactive": true,
  "subscriptionexpires": "2024-02-15T00:00:00.000Z"
}
```

## Response Format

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

## Authentication

The API uses session-based authentication. Users must be logged in to access protected endpoints. Include the session cookie in requests or use the authentication check endpoint.

## Rate Limiting

- 100 requests per 15 minutes per IP
- Higher limits for authenticated users
- Separate limits for different endpoint types

## Categories

Common product categories:
- Electronics
- Vehicles
- Real Estate
- Fashion & Beauty
- Home & Garden
- Sports & Recreation
- Books & Education
- Health & Beauty
- Business & Industrial
- Services

## Subscription Tiers

### Basic (50 ETB/month)
- Up to 10 listings
- Basic support
- No featured listings
- No urgent listings

### Premium (150 ETB/month)
- Up to 50 listings
- Featured listings (7 days)
- Urgent listings (3 days)
- Priority support
- Analytics dashboard

### Enterprise (300 ETB/month)
- Unlimited listings
- All premium features
- Bulk upload
- Advanced analytics
- Dedicated support

## Getting Started

1. **Register a user account** with phone and location
2. **Browse products** using search and filters
3. **Contact sellers** through the messaging system
4. **Upgrade to seller** by purchasing a subscription
5. **Create listings** with images and contact info
6. **Manage your dashboard** with analytics and conversations

## Webhook Events

### Stripe Webhooks
- `payment_intent.succeeded` - Subscription payment confirmed
- `payment_intent.payment_failed` - Payment failed
- `invoice.payment_succeeded` - Recurring payment successful
- `invoice.payment_failed` - Recurring payment failed

## Support

For support and questions:
- Check the API documentation
- Review the test files for usage examples
- Contact the development team

---

**Built with ❤️ for the Ethiopian marketplace community**
