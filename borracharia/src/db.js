const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
  user: process.env.DB_USER || 'borracharia_user',
  password: process.env.DB_PASSWORD || process.env.DB_PASS || 'borracharia_password',
  database: process.env.DB_NAME || 'borracharia_db',
});

module.exports = pool;

