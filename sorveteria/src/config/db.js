const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
  user: process.env.DB_USER || 'sorveteria',
  password: process.env.DB_PASSWORD || process.env.DB_PASS || 'sorveteria_pass',
  database: process.env.DB_NAME || 'sorveteria_db',
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};

