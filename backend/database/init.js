const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'supplements.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

function initializeDatabase() {
  // Products table
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price REAL NOT NULL,
      stock INTEGER NOT NULL,
      image TEXT,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Cart table
  db.run(`
    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      session_id TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `);

  // Orders table
  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      total_price REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Order items table
  db.run(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `);

  // Insert sample products
  const sampleProducts = [
    { name: 'C4 Pre-Workout', category: 'Pre-Workout', price: 45.99, stock: 50, description: 'Explosive energy and endurance' },
    { name: 'Gold Whey Protein', category: 'Protein', price: 59.99, stock: 100, description: 'Premium whey protein isolate' },
    { name: 'Creatine Monohydrate', category: 'Creatine', price: 29.99, stock: 75, description: 'Pure creatine for muscle strength' },
    { name: 'BCAA 2:1:1', category: 'Amino Acids', price: 34.99, stock: 60, description: 'Branch chain amino acids' },
    { name: 'Fish Oil Omega-3', category: 'Supplements', price: 24.99, stock: 80, description: 'Heart and joint health support' },
  ];

  db.all('SELECT COUNT(*) as count FROM products', (err, rows) => {
    if (err) {
      console.error('Error checking products count:', err);
      return;
    }
    
    if (rows && rows.length > 0 && rows[0].count === 0) {
      const stmt = db.prepare(`
        INSERT INTO products (name, category, price, stock, description) 
        VALUES (?, ?, ?, ?, ?)
      `);
      
      sampleProducts.forEach(product => {
        stmt.run(product.name, product.category, product.price, product.stock, product.description);
      });
      
      stmt.finalize();
      console.log('Sample products inserted');
    }
  });
}

module.exports = db;
