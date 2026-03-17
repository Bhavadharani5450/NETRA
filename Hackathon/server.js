require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

// Set up PostgreSQL connection using .env variables
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Initialize database table if not exists
const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS links (
        id SERIAL PRIMARY KEY,
        url TEXT UNIQUE NOT NULL,
        is_verified BOOLEAN NOT NULL,
        category VARCHAR(100) NOT NULL,
        risk_score INTEGER NOT NULL,
        label TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Database table 'links' initialized.");
  } catch (err) {
    console.error("Error initializing database:", err);
  }
};
initDb();

// Endpoint to save URL
app.post('/api/save-url', async (req, res) => {
  const { url, is_verified, category, risk_score, label } = req.body;
  if (!url) return res.status(400).json({ error: 'URL is required' });

  try {
    // Check if URL already exists
    const checkRes = await pool.query('SELECT id FROM links WHERE url = $1', [url]);
    if (checkRes.rows.length > 0) {
      return res.status(409).json({ message: 'URL already exists' });
    }

    // Insert new URL
    const query = `
      INSERT INTO links (url, is_verified, category, risk_score, label) 
      VALUES ($1, $2, $3, $4, $5) 
      RETURNING *;
    `;
    const values = [url, is_verified, category, risk_score, label];
    const insertRes = await pool.query(query, values);

    res.status(201).json({ success: true, link: insertRes.rows[0] });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
