# Cart Integration Guide

## Overview
This guide explains the cart functionality that has been integrated into your Myntra clone application.

## Features Implemented

### 1. Cart Management
- **Add to Cart**: Users can add products to their cart (requires login)
- **View Cart**: Users can view all items in their cart
- **Update Quantity**: Users can increase/decrease item quantities
- **Remove Items**: Users can remove individual items from cart
- **Clear Cart**: Users can clear their entire cart
- **Cart Count**: Navigation shows cart item count with badge

### 2. User Authentication Integration
- Cart functionality requires user login
- Each user has their own cart
- Cart persists across sessions
- Automatic redirect to login if not authenticated

### 3. Real-time Updates
- Cart count updates automatically when items are added/removed
- Cart updates are synchronized across components
- Visual feedback for cart operations

## Backend API Endpoints

### Cart Routes (`/api/cart`)
- `POST /add` - Add item to cart
- `GET /:userId` - Get user's cart
- `PUT /update` - Update item quantity
- `DELETE /remove` - Remove item from cart
- `DELETE /clear` - Clear entire cart

### Request/Response Examples

#### Add to Cart
```javascript
POST /api/cart/add
{
  "userId": "user_id_here",
  "productId": "product_id_here",
  "quantity": 1
}
```

#### Get Cart
```javascript
GET /api/cart/:userId
// Returns cart with populated product details
```

## Frontend Components

### 1. Cart Component (`/src/Cart.jsx`)
- Displays all cart items
- Handles quantity updates
- Shows order summary
- Provides remove/clear functionality

### 2. ProfileCard Component (`/src/components/ProfileCard.jsx`)
- "Add to Cart" button on each product
- Requires user authentication
- Shows success/error feedback

### 3. Navigation Component (`/src/components/Nav.jsx`)
- Cart button with item count badge
- Redirects to login if not authenticated
- Updates cart count in real-time

## Database Schema

### Cart Model
```javascript
{
  userId: ObjectId (ref: 'User'),
  products: [
    {
      productId: ObjectId (ref: 'Product'),
      quantity: Number
    }
  ],
  timestamps: true
}
```

## Usage Instructions

### For Users
1. **Login**: First, users must log in to access cart functionality
2. **Add Items**: Click "Add to Cart" on any product
3. **View Cart**: Click the cart icon in navigation
4. **Manage Cart**: Update quantities, remove items, or clear cart
5. **Checkout**: Proceed to checkout (placeholder functionality)

### For Developers
1. **Backend**: Ensure MongoDB is running and cart routes are active
2. **Frontend**: Cart functionality is automatically available after login
3. **Testing**: Test cart operations with different user accounts

## Error Handling
- Missing authentication redirects to login
- Invalid requests return appropriate error messages
- Network errors show user-friendly alerts
- Cart operations are validated on both frontend and backend

## Security Features
- User authentication required for all cart operations
- Cart data is isolated per user
- Input validation on all cart endpoints
- Error handling prevents data corruption

## Future Enhancements
- Order processing and checkout
- Cart persistence across devices
- Wishlist functionality
- Cart sharing capabilities
- Advanced cart analytics
