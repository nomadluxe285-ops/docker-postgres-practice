const http = require('http');
const { Client } = require('pg');

// Налаштування підключення до PostgreSQL
const client = new Client({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Підключення до бази даних
async function start() {
    try {
        await client.connect();
        await client.query('SELECT 1');

        console.log('Successfully connected to PostgreSQL!');

        http.createServer((req, res) => {
            res.writeHead(200, {
                'Content-Type': 'text/plain'
            });
            res.end('PostgreSQL connection successful!');
        }).listen(3000, '0.0.0.0', () => {
            console.log('Server running on port 3000');
        });

    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }
}

start();
