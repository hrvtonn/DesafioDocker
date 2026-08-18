const http = require('http');
const app = require('./app');
const db = require('./db');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

server.on('error', (err) => {
  console.error('Server error:', err);
});

// Test database connection before starting the server
db.query('SELECT NOW()')
  .then(() => {
    console.log('Successfully connected to PostgreSQL database');
    server.listen(PORT, () => {
      console.log(`Mercadinho API is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to the database', err);
    process.exit(1);
  });
