const express = require('express');
const router = express.Router();
const db = require('../database/init');

// Get cart items
router.get('/:sessionId', (req, res) => {
  db.all(
    `SELECT c.id, c.product_id, c.quantity, p.name, p.price, p.stock 
     FROM cart c 
     JOIN products p ON c.product_id = p.id 
     WHERE c.session_id = ?`,
    [req.params.sessionId],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: 'Failed to fetch cart' });
        return;
      }
      res.json(rows);
    }
  );
});

// Add to cart
router.post('/', (req, res) => {
  const { sessionId, productId, quantity } = req.body;

  if (!sessionId || !productId || !quantity) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  // Check if product exists and has stock
  db.get('SELECT stock FROM products WHERE id = ?', [productId], (err, product) => {
    if (err || !product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    if (product.stock < quantity) {
      res.status(400).json({ error: 'Insufficient stock' });
      return;
    }

    // Check if item already in cart
    db.get(
      'SELECT id, quantity FROM cart WHERE session_id = ? AND product_id = ?',
      [sessionId, productId],
      (err, cartItem) => {
        if (cartItem) {
          // Update quantity
          db.run(
            'UPDATE cart SET quantity = quantity + ? WHERE id = ?',
            [quantity, cartItem.id],
            (err) => {
              if (err) {
                res.status(500).json({ error: 'Failed to update cart' });
                return;
              }
              res.json({ message: 'Cart updated' });
            }
          );
        } else {
          // Add new item
          db.run(
            'INSERT INTO cart (product_id, quantity, session_id) VALUES (?, ?, ?)',
            [productId, quantity, sessionId],
            function(err) {
              if (err) {
                res.status(500).json({ error: 'Failed to add to cart' });
                return;
              }
              res.status(201).json({ id: this.lastID });
            }
          );
        }
      }
    );
  });
});

// Remove from cart
router.delete('/:cartItemId', (req, res) => {
  db.run('DELETE FROM cart WHERE id = ?', [req.params.cartItemId], function(err) {
    if (err) {
      res.status(500).json({ error: 'Failed to remove item' });
      return;
    }
    res.json({ message: 'Item removed from cart' });
  });
});

// Clear cart
router.delete('/session/:sessionId', (req, res) => {
  db.run('DELETE FROM cart WHERE session_id = ?', [req.params.sessionId], function(err) {
    if (err) {
      res.status(500).json({ error: 'Failed to clear cart' });
      return;
    }
    res.json({ message: 'Cart cleared' });
  });
});

module.exports = router;
