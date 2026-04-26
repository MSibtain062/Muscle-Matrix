const express = require('express');
const router = express.Router();
const db = require('../database/init');

// Get all orders
router.get('/', (req, res) => {
  db.all('SELECT * FROM orders ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'Failed to fetch orders' });
      return;
    }
    res.json(rows);
  });
});

// Get single order with items
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM orders WHERE id = ?', [req.params.id], (err, order) => {
    if (err || !order) {
      res.status(404).json({ error: 'Order not found' });
      return;
    }

    db.all('SELECT * FROM order_items WHERE order_id = ?', [req.params.id], (err, items) => {
      if (err) {
        res.status(500).json({ error: 'Failed to fetch order items' });
        return;
      }
      res.json({ ...order, items });
    });
  });
});

// Create order
router.post('/', (req, res) => {
  const { customerName, customerEmail, cartItems, totalPrice, sessionId } = req.body;

  if (!customerName || !customerEmail || !cartItems || cartItems.length === 0) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  // Create order
  db.run(
    'INSERT INTO orders (customer_name, customer_email, total_price) VALUES (?, ?, ?)',
    [customerName, customerEmail, totalPrice],
    function(err) {
      if (err) {
        res.status(500).json({ error: 'Failed to create order' });
        return;
      }

      const orderId = this.lastID;

      // Add order items
      const stmt = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');
      
      cartItems.forEach(item => {
        stmt.run(orderId, item.product_id, item.quantity, item.price);
      });

      stmt.finalize((err) => {
        if (err) {
          res.status(500).json({ error: 'Failed to add order items' });
          return;
        }

        // Clear cart
        db.run('DELETE FROM cart WHERE session_id = ?', [sessionId], (err) => {
          res.status(201).json({ 
            orderId, 
            message: 'Order created successfully',
            customerName,
            totalPrice
          });
        });
      });
    }
  );
});

// Update order status
router.put('/:id', (req, res) => {
  const { status } = req.body;

  if (!status) {
    res.status(400).json({ error: 'Status is required' });
    return;
  }

  db.run('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: 'Failed to update order' });
      return;
    }
    res.json({ message: 'Order updated successfully' });
  });
});

module.exports = router;
