const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

const pool = new Pool({
    host: process.env.POSTGRES_HOST,
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    port: parseInt(process.env.POSTGRES_PORT || '6543', 10),
    ssl: {
        rejectUnauthorized: false
    },
});

async function inspect() {
    try {
        const res = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
        console.log('Tables:', res.rows.map(r => r.table_name));

        if (res.rows.length > 0) {
            // Pick the first table and show columns
            const tableName = res.rows[0].table_name;
            console.log(`\nColumns for ${tableName}:`);
            const cols = await pool.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = '${tableName}'
        `);
            console.log(cols.rows);

            // Show a sample row
            console.log(`\nSample row from ${tableName}:`);
            const sample = await pool.query(`SELECT * FROM "${tableName}" LIMIT 1`);
            console.log(sample.rows[0]);
        }

    } catch (err) {
        console.error(err);
    } finally {
        await pool.end();
    }
}

inspect();
