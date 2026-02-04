# API Testing Guide

This guide provides examples for testing all API endpoints using curl or any HTTP client.

## Base URL
```
http://localhost:3000/api
```

---

## Products API

### 1. Get All Products
```bash
curl http://localhost:3000/api/products
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Laptop Pro 15",
      "description": "High-performance laptop",
      "price": 1299.99,
      "stock": 15,
      "category": "Electronics",
      "imageUrl": "https://...",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. Get Products by Category
```bash
curl "http://localhost:3000/api/products?category=Electronics"
```

### 3. Get Single Product
```bash
curl http://localhost:3000/api/products/{product-id}
```

### 4. Create Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Product",
    "description": "Product description",
    "price": 99.99,
    "stock": 50,
    "category": "Electronics",
    "type": "PHYSICAL"
  }'
```

### 5. Update Product
```bash
curl -X PUT http://localhost:3000/api/products/{product-id} \
  -H "Content-Type: application/json" \
  -d '{
    "price": 89.99,
    "stock": 45
  }'
```

### 6. Delete Product
```bash
curl -X DELETE http://localhost:3000/api/products/{product-id}
```

---

## Cart API

### 1. Get Cart
```bash
curl http://localhost:3000/api/cart \
  -H "Cookie: sessionId=your-session-id"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "uuid",
        "productId": "uuid",
        "quantity": 2,
        "product": {
          "name": "Laptop Pro 15",
          "price": 1299.99
        }
      }
    ],
    "total": 2599.98
  }
}
```

### 2. Add to Cart
```bash
curl -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "product-uuid",
    "quantity": 1
  }'
```

### 3. Update Cart Item
```bash
curl -X PUT http://localhost:3000/api/cart/{cart-item-id} \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 3
  }'
```

### 4. Remove Cart Item
```bash
curl -X DELETE http://localhost:3000/api/cart/{cart-item-id}
```

### 5. Clear Cart
```bash
curl -X DELETE http://localhost:3000/api/cart
```

---

## Orders API

### 1. Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Cookie: sessionId=your-session-id" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "totalAmount": 2599.98,
    "status": "PENDING",
    "items": [
      {
        "productId": "uuid",
        "quantity": 2,
        "price": 1299.99
      }
    ]
  }
}
```

### 2. Get All Orders
```bash
curl http://localhost:3000/api/orders
```

### 3. Get Orders by Email
```bash
curl "http://localhost:3000/api/orders?email=john@example.com"
```

### 4. Get Single Order
```bash
curl http://localhost:3000/api/orders/{order-id}
```

### 5. Update Order Status
```bash
curl -X PATCH http://localhost:3000/api/orders/{order-id} \
  -H "Content-Type: application/json" \
  -d '{
    "status": "PROCESSING"
  }'
```

**Valid Status Values:**
- `PENDING`
- `PROCESSING`
- `SHIPPED`
- `DELIVERED`
- `CANCELLED`

---

## Complete Workflow Example

### 1. Browse Products
```bash
curl http://localhost:3000/api/products
```

### 2. Add Items to Cart
```bash
# Add first product
curl -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId":"product-1-id","quantity":2}'

# Add second product
curl -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId":"product-2-id","quantity":1}'
```

### 3. View Cart
```bash
curl http://localhost:3000/api/cart
```

### 4. Update Quantity
```bash
curl -X PUT http://localhost:3000/api/cart/{cart-item-id} \
  -H "Content-Type: application/json" \
  -d '{"quantity":3}'
```

### 5. Checkout
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com"
  }'
```

### 6. View Order History
```bash
curl "http://localhost:3000/api/orders?email=john@example.com"
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Missing required fields"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Product not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Failed to process request"
}
```

---

## Using Postman

1. Import the following as a collection
2. Set base URL: `http://localhost:3000/api`
3. Enable cookie management for cart session
4. Test each endpoint sequentially

## Using Browser DevTools

Open browser console and use fetch:

```javascript
// Get products
fetch('http://localhost:3000/api/products')
  .then(r => r.json())
  .then(console.log);

// Add to cart
fetch('http://localhost:3000/api/cart', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({productId: 'uuid', quantity: 1})
})
  .then(r => r.json())
  .then(console.log);
```
