// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Generate unique session ID for cart
const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('sessionId', sessionId);
  }
  return sessionId;
};

// ============ PRODUCTS API ============
const ProductAPI = {
  // Get all products
  async getAll() {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  // Get single product
  async getById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  },

  // Add product (admin)
  async create(productData) {
    try {
      const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating product:', error);
      return null;
    }
  },

  // Update product
  async update(id, productData) {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      return await response.json();
    } catch (error) {
      console.error('Error updating product:', error);
      return null;
    }
  },

  // Delete product
  async delete(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Error deleting product:', error);
      return null;
    }
  }
};

// ============ CART API ============
const CartAPI = {
  // Get cart items
  async getItems() {
    try {
      const sessionId = getSessionId();
      const response = await fetch(`${API_BASE_URL}/cart/${sessionId}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching cart:', error);
      return [];
    }
  },

  // Add to cart
  async addItem(productId, quantity = 1) {
    try {
      const sessionId = getSessionId();
      const response = await fetch(`${API_BASE_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          productId,
          quantity
        })
      });
      return await response.json();
    } catch (error) {
      console.error('Error adding to cart:', error);
      return null;
    }
  },

  // Remove from cart
  async removeItem(cartItemId) {
    try {
      const response = await fetch(`${API_BASE_URL}/cart/${cartItemId}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Error removing from cart:', error);
      return null;
    }
  },

  // Clear cart
  async clear() {
    try {
      const sessionId = getSessionId();
      const response = await fetch(`${API_BASE_URL}/cart/session/${sessionId}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Error clearing cart:', error);
      return null;
    }
  }
};

// ============ ORDERS API ============
const OrderAPI = {
  // Get all orders
  async getAll() {
    try {
      const response = await fetch(`${API_BASE_URL}/orders`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching orders:', error);
      return [];
    }
  },

  // Get single order
  async getById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${id}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching order:', error);
      return null;
    }
  },

  // Create order
  async create(customerName, customerEmail, cartItems, totalPrice) {
    try {
      const sessionId = getSessionId();
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          cartItems,
          totalPrice,
          sessionId
        })
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating order:', error);
      return null;
    }
  },

  // Update order status
  async updateStatus(id, status) {
    try {
      const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      return await response.json();
    } catch (error) {
      console.error('Error updating order:', error);
      return null;
    }
  }
};
