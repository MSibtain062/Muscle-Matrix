# Supplements Store Backend Setup

## Project Structure
```
supplements/
├── index.html (frontend)
├── backend/
│   ├── server.js (main server)
│   ├── package.json (dependencies)
│   ├── .env (environment config)
│   ├── api-client.js (frontend API helper)
│   ├── database/
│   │   ├── init.js (database initialization)
│   │   └── supplements.db (SQLite database)
│   └── routes/
│       ├── products.js (product endpoints)
│       ├── cart.js (shopping cart endpoints)
│       └── orders.js (order management endpoints)
```

## Installation Steps

### 1. Install Node.js
Download and install from https://nodejs.org/ (LTS version recommended)

### 2. Install Dependencies
Open terminal/command prompt in the `backend` folder and run:
```bash
npm install
```

### 3. Start the Server
```bash
npm start
```
Or for development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Shopping Cart
- `GET /api/cart/:sessionId` - Get cart items
- `POST /api/cart` - Add item to cart
- `DELETE /api/cart/:cartItemId` - Remove item from cart
- `DELETE /api/cart/session/:sessionId` - Clear entire cart

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get single order with items
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status

## Frontend Integration

1. Copy `api-client.js` from backend folder to your frontend root
2. Include it in your HTML:
```html
<script src="api-client.js"></script>
```

3. Use the API in your JavaScript:
```javascript
// Get all products
const products = await ProductAPI.getAll();

// Add to cart
await CartAPI.addItem(productId, quantity);

// Get cart
const cartItems = await CartAPI.getItems();

// Create order
await OrderAPI.create(name, email, cartItems, total);
```

## Sample Products
The database includes these sample products:
- C4 Pre-Workout ($45.99)
- Gold Whey Protein ($59.99)
- Creatine Monohydrate ($29.99)
- BCAA 2:1:1 ($34.99)
- Fish Oil Omega-3 ($24.99)

You can add more via the admin interface or API.

## Testing the Backend
Visit `http://localhost:5000/api/health` to verify the server is running.
