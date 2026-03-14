import mysql from 'mysql2/promise';
import { envConfig } from './env.config';

// Create a connection pool optimized for performance and scaling
const pool = mysql.createPool({
  host: envConfig.DB_HOST,
  user: envConfig.DB_USER,
  password: envConfig.DB_PASSWORD,
  database: envConfig.DB_NAME,
  port: envConfig.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
