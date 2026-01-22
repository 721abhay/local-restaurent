# API Specification
**Project:** Complete Restaurant Website
**Version:** 1.0

## Base URL
`https://api.restaurantname.com/v1`

## Authentication
- **Method:** JWT (JSON Web Tokens)
- **Header:** `Authorization: Bearer <token>`

## Endpoints

### 1. Auth
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/refresh` - Refresh access token

### 2. Users
- `GET /users/me` - Get current user profile
- `PUT /users/me` - Update profile
- `GET /users/{id}/orders` - Get user order history

### 3. Menu
- `GET /menu` - List all menu items (Query params: category, dietary)
- `GET /menu/{id}` - Get single dish details
- `GET /menu/categories` - Get list of categories
- `GET /menu/specials` - Get current specials

### 4. Reservations
- `POST /reservations` - Create a new reservation
- `GET /reservations/availability` - Check slots (Query: date, party_size, branch_id)
- `GET /reservations/{id}` - Get reservation details
- `PUT /reservations/{id}` - Modify reservation
- `DELETE /reservations/{id}` - Cancel reservation

### 5. Orders
- `POST /orders` - Place a new order
- `GET /orders/{id}` - Get order status
- `GET /orders/track/{tracking_id}` - Public tracking endpoint

### 6. Branches
- `GET /branches` - List all locations
- `GET /branches/{id}` - Get specific branch details

### 7. Reviews
- `GET /reviews` - List reviews (Query: branch_id, rating)
- `POST /reviews` - Submit a review

### 8. Events
- `GET /events` - List upcoming events
- `POST /events/inquiry` - Send event inquiry
