const express = require('express');
const router = express.Router();
const db = require('../config/db');

// List all orders
router.get('/', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM orders ORDER BY id ASC');
    // For compatibility, convert columns if needed (e.g., snake_case to camelCase)
    const formattedRows = rows.map(row => ({
      id: row.id,
      clientId: row.client_id,
      products: row.products,
      total: parseFloat(row.total), // PostgreSQL numeric comes as string
      status: row.status
    }));
    res.json(formattedRows);
  } catch (err) {
    next(err);
  }
});

// Get a specific order by ID
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM orders WHERE id = $1', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Order not found' });
    
    const row = rows[0];
    res.json({
      id: row.id,
      clientId: row.client_id,
      products: row.products,
      total: parseFloat(row.total),
      status: row.status
    });
  } catch (err) {
    next(err);
  }
});

// Add a new order
router.post('/', async (req, res, next) => {
  try {
    const { clientId, products, total, status } = req.body;
    if (
      !clientId ||
      !Array.isArray(products) ||
      typeof total !== 'number' ||
      !status
    ) {
      return res.status(400).json({ message: 'Invalid data' });
    }
    
    const { rows } = await db.query(
      'INSERT INTO orders (client_id, products, total, status) VALUES ($1, $2, $3, $4) RETURNING *',
      [clientId, products, total, status]
    );
    
    const row = rows[0];
    res.status(201).json({
      id: row.id,
      clientId: row.client_id,
      products: row.products,
      total: parseFloat(row.total),
      status: row.status
    });
  } catch (err) {
    next(err);
  }
});

// Update an order status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({ message: 'Invalid data' });
    }
    
    const { rows } = await db.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    
    if (rows.length === 0) return res.status(404).json({ message: 'Order not found' });
    
    const row = rows[0];
    res.json({
      id: row.id,
      clientId: row.client_id,
      products: row.products,
      total: parseFloat(row.total),
      status: row.status
    });
  } catch (err) {
    next(err);
  }
});

// Delete an order
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('DELETE FROM orders WHERE id = $1 RETURNING *', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Order not found' });
    
    const row = rows[0];
    res.json({
      id: row.id,
      clientId: row.client_id,
      products: row.products,
      total: parseFloat(row.total),
      status: row.status
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
