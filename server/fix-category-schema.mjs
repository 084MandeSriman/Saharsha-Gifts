import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'saharsha_gifts',
  waitForConnections: true,
  connectionLimit: 5,
});

const ensureCategoryImageColumn = async () => {
  const [rows] = await pool.query("SHOW COLUMNS FROM categories LIKE 'image_url'");
  if (rows.length === 0) {
    await pool.query("ALTER TABLE categories ADD COLUMN image_url VARCHAR(500) NULL AFTER tagline");
    console.log('Added image_url to categories table');
  } else {
    console.log('image_url already exists in categories table');
  }

  const [cols] = await pool.query('SHOW COLUMNS FROM categories');
  console.log(cols.map((c) => c.Field));
};

try {
  await ensureCategoryImageColumn();
} finally {
  await pool.end();
}
