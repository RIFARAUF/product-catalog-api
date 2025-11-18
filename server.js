// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory product data (at least 5 products, 3 categories, mixed inStock)
const products = [
  { id: 1, name: "Laptop",       category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone",   category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Headphones",   category: "Accessories", price: 1500,  inStock: false },
  { id: 4, name: "Office Chair", category: "Furniture",   price: 8000,  inStock: true },
  { id: 5, name: "Mouse Pad",    category: "Accessories", price: 300,   inStock: false }
];

// Middleware to serve static frontend from /public
app.use(express.static(path.join(__dirname, 'public')));

// GET /products -> return all products
app.get('/products', (req, res) => {
  res.json(products);
});

// GET /products/categories -> return unique categories
app.get('/products/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// GET /products/instock -> return only in-stock products
app.get('/products/instock', (req, res) => {
  const inStockProducts = products.filter(p => p.inStock === true);
  res.json(inStockProducts);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}/products`);
  console.log(`✅ Server running at http://localhost:${PORT}/products/categories`);
    console.log(`✅ Server running at http://localhost:${PORT}/products/instock`);
    console.log(`✅ Server running at http://localhost:${PORT}/`);

});