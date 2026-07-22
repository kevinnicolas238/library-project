const express = require('express');
const cors = require('cors');
const db = require('./config/db');
const bookRoutes = require('./routes/book.routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Library API is running'
    });
});

app.get('/api/health/db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1 + 1 AS result');

        res.json({
            message: 'Database connection successful',
            result: rows[0].result
        });
    } catch (error) {
        res.status(500).json({
            message: 'Database connection failed',
            error: error.message
        });
    }
});

app.use('/api/books', bookRoutes);

app.use(errorMiddleware);

module.exports = app;