// Import the mysql2 library, which allows Node.js to connect to MySQL databases
const mysql = require('mysql2');
require('dotenv').config();

// Create a connection pool for database connections
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10, // Supports high-volume freight transactions
  queueLimit: 0
});

// Export the pool as a promise
module.exports = pool.promise();