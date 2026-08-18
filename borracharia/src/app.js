const express = require('express');
const servicesRoutes = require('./routes/services');
const clientsRoutes = require('./routes/clients');
const ordersRoutes = require('./routes/orders');

const app = express();

app.use(express.json());

app.use('/api/services', servicesRoutes);
app.use('/api/clients', clientsRoutes);
app.use('/api/orders', ordersRoutes);

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

module.exports = app;
