import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.POSTGRES_HOST,
  database: process.env.POSTGRES_DB,
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  port: parseInt(process.env.POSTGRES_PORT || '6543', 10),
  ssl: {
    rejectUnauthorized: false, // Often needed for cloud DBs if certificates aren't set up perfectly
  },
});

export default pool;
