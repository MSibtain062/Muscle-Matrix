const db = require('./database/init');

// Product data with prices in Rs
const products = [
  { name: '100% Beef Aminos 400 Tabs (Universal)', category: 'Amino Acids', price: 8250, stock: 50 },
  { name: 'ABE Pump Pre-workout', category: 'Pre-Workout', price: 10250, stock: 50 },
  { name: 'Amino Build 40 Servings (MuscleTech)', category: 'Amino Acids', price: 11750, stock: 50 },
  { name: 'Anabolic Iso Kevin Levrone Whey', category: 'Protein', price: 23250, stock: 50 },
  { name: 'Applied Nutrition Beef Protein (Beef-XP)', category: 'Protein', price: 32750, stock: 50 },
  { name: 'Badass Pump Pre-workout', category: 'Pre-Workout', price: 11250, stock: 50 },
  { name: 'BCAA Revolution 30 Servings (MuscleSport)', category: 'BCAA', price: 9250, stock: 50 },
  { name: 'Beast Pre-workout', category: 'Pre-Workout', price: 8250, stock: 50 },
  { name: 'Best BCAA 30 Servings (BPI Sports)', category: 'BCAA', price: 7250, stock: 50 },
  { name: 'Big Ramy Whey Protein', category: 'Protein', price: 17250, stock: 50 },
  { name: 'C4 Pre-workout (30 Servings)', category: 'Pre-Workout', price: 10415, stock: 50 },
  { name: 'Carnivor Beef Protein (4 lbs)', category: 'Protein', price: 19250, stock: 50 },
  { name: 'Centrum Men 120 Tabs', category: 'Vitamins', price: 5550, stock: 50 },
  { name: 'Centrum Women 50+ 275 Tabs', category: 'Vitamins', price: 9250, stock: 50 },
  { name: 'Convict Pre-workout (Condemned Labs)', category: 'Pre-Workout', price: 10750, stock: 50 },
  { name: 'The Curse! Creatine', category: 'Creatine', price: 6250, stock: 50 },
  { name: 'Demon BCAA 60 Servings (Insane Labz)', category: 'BCAA', price: 8750, stock: 50 },
  { name: 'EAA + Hydration 30 Servings (Nutrex)', category: 'Amino Acids', price: 8250, stock: 50 },
  { name: 'Geasr EAA', category: 'Amino Acids', price: 8250, stock: 50 },
  { name: 'Gold BCAA (Kevin Levrone)', category: 'BCAA', price: 9250, stock: 50 },
  { name: 'Gold Creatine (Kevin Levrone)', category: 'Creatine', price: 7550, stock: 50 },
  { name: 'Gold L-Carnitine (Kevin Levrone)', category: 'L-Carnitine', price: 6250, stock: 50 },
  { name: 'Hardcore BCAAs', category: 'BCAA', price: 7750, stock: 50 },
  { name: 'Impact Creatine 1kg (MyProtein)', category: 'Creatine', price: 14250, stock: 50 },
  { name: 'Anabolic Prime Pro Whey (Kevin Levrone)', category: 'Protein', price: 23105, stock: 50 },
  { name: 'King Whey (Ronnie Coleman)', category: 'Protein', price: 18250, stock: 50 },
  { name: 'KL-Gold-Whey 2kg', category: 'Protein', price: 19250, stock: 50 },
  { name: 'Madness Pre-workout (Mutant)', category: 'Pre-Workout', price: 8750, stock: 50 },
  { name: 'Mammoth Pump Pre-workout', category: 'Pre-Workout', price: 10250, stock: 50 },
  { name: 'Mega Sport Creatine', category: 'Creatine', price: 5750, stock: 50 },
  { name: 'MuscleTech Fish Oils', category: 'Supplements', price: 5250, stock: 50 },
  { name: 'Nitro-Tech Whey Protein (4 lbs)', category: 'Protein', price: 19250, stock: 50 },
  { name: 'MuscleTech Platinum Multi Vitamin', category: 'Vitamins', price: 5250, stock: 50 },
  { name: 'MuscleTech ISO Whey (5 lbs)', category: 'Protein', price: 24250, stock: 50 },
  { name: 'Nutrex EAA+', category: 'Amino Acids', price: 7750, stock: 50 },
  { name: 'One Raw Creatine 100 Servings (ZooMad)', category: 'Creatine', price: 11250, stock: 50 },
  { name: 'Outlift Burn Pre-workout', category: 'Pre-Workout', price: 12250, stock: 50 },
  { name: 'Outrage Pre-workout', category: 'Pre-Workout', price: 9250, stock: 50 },
  { name: 'Platinum 100% EAA (MuscleTech)', category: 'Amino Acids', price: 9250, stock: 50 },
  { name: 'ProScience Whey', category: 'Protein', price: 16250, stock: 50 },
  { name: 'Psychotic Pre-workout (Insane Labz)', category: 'Pre-Workout', price: 11749, stock: 50 },
  { name: 'Pump Extreme Pre-workout', category: 'Pre-Workout', price: 9750, stock: 50 },
  { name: 'R1 BCAA 30 Servings (Rule1)', category: 'BCAA', price: 7750, stock: 50 },
  { name: 'R1 Essential Amino 30 Servings (Rule1)', category: 'Amino Acids', price: 8250, stock: 50 },
  { name: 'RC Fish Oil 120 Softgels', category: 'Supplements', price: 5750, stock: 50 },
  { name: 'Red Rex BCAA 30 Servings (Big Ramy)', category: 'BCAA', price: 8250, stock: 50 },
  { name: 'Ronnie Coleman Creatine XS', category: 'Creatine', price: 7250, stock: 50 },
  { name: 'Shaaboom Pump Pre-workout', category: 'Pre-Workout', price: 11250, stock: 50 },
  { name: 'Superior 14 Ripped Whey 2kg', category: 'Protein', price: 18750, stock: 50 },
  { name: 'Total War Black Ops Pre-workout', category: 'Pre-Workout', price: 13250, stock: 50 },
  { name: 'Xtend EAA 30 Servings (Scivation)', category: 'Amino Acids', price: 9250, stock: 50 },
  { name: 'Xtend Original BCAA (30 Servings)', category: 'BCAA', price: 8550, stock: 50 },
];

// Add products to database
function addProducts() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO products (name, category, price, stock, description) 
    VALUES (?, ?, ?, ?, ?)
  `);

  let count = 0;
  products.forEach((product) => {
    stmt.run(
      product.name,
      product.category,
      product.price,
      product.stock,
      `Premium ${product.category.toLowerCase()} supplement`
    );
    count++;
  });

  stmt.finalize((err) => {
    if (err) {
      console.error('Error adding products:', err);
    } else {
      console.log(`✓ Successfully added ${count} products to the database!`);
      console.log('Prices have been reduced by Rs. 250 from the original prices.');
      process.exit(0);
    }
  });
}

// Wait for database to initialize, then add products
setTimeout(() => {
  addProducts();
}, 1000);
