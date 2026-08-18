const express = require('express');
const router = express.Router();
const db = require('../config/db');

// List all products
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM products ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// Get a specific product by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM products WHERE id = $1', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Add a new product
router.post('/', async (req, res, next) => {
  try {
    const { name, price, stock } = req.body;
    if (!name || typeof price !== 'number' || typeof stock !== 'number') {
      return res.status(400).json({ message: 'Invalid data' });
    }
    const { rows } = await db.query(
      'INSERT INTO products (name, price, stock) VALUES ($1, $2, $3) RETURNING *',
      [name, price, stock]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Update a product
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, price, stock } = req.body;
    if (!name || typeof price !== 'number' || typeof stock !== 'number') {
      return res.status(400).json({ message: 'Invalid data' });
    }
    const { rows } = await db.query(
      'UPDATE products SET name = $1, price = $2, stock = $3 WHERE id = $4 RETURNING *',
      [name, price, stock, id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

// Delete a product
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
