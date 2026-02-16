const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'postgres',
    port: process.env.DB_PORT || 5432,
});

pool.connect()
    .then(client => {
        console.log('PostgreSQL connected');
        client.release();
    })
    .catch(err => {
        console.error('PostgreSQL connection error:', err.message);
    });

module.exports = pool;
