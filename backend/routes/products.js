const express = require('express');
const router = express.Router();
const db = require('../database/init');

// Get all products
router.get('/', (req, res) => {
  db.all('SELECT * FROM products', (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'Failed to fetch products' });
      return;
    }
    res.json(rows);
  });
});

// Get single product
router.get('/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      res.status(500).json({ error: 'Failed to fetch product' });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json(row);
  });
});

// Add new product (admin)
router.post('/', (req, res) => {
  const { name, category, price, stock, description, image } = req.body;
  
  if (!name || !price || !stock) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  db.run(
    'INSERT INTO products (name, category, price, stock, description, image) VALUES (?, ?, ?, ?, ?, ?)',
    [name, category, price, stock, description, image],
    function(err) {
      if (err) {
        res.status(500).json({ error: 'Failed to add product' });
        return;
      }
      res.status(201).json({ id: this.lastID, name, category, price, stock });
    }
  );
});

// Update product
router.put('/:id', (req, res) => {
  const { name, category, price, stock, description, image } = req.body;
  
  db.run(
    'UPDATE products SET name = ?, category = ?, price = ?, stock = ?, description = ?, image = ? WHERE id = ?',
    [name, category, price, stock, description, image, req.params.id],
    function(err) {
      if (err) {
        res.status(500).json({ error: 'Failed to update product' });
        return;
      }
      res.json({ message: 'Product updated successfully' });
    }
  );
});

// Delete product
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: 'Failed to delete product' });
      return;
    }
    res.json({ message: 'Product deleted successfully' });
  });
});

module.exports = router;
