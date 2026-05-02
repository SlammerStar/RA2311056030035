const cors = require('cors');
const express = require('express');
const logger = require('../logging_middleware/logger');
const { getTopNotifications } = require('./logic');

const app = express();
app.use(express.json());
app.use(cors());
app.use(logger);

app.get('/', (req, res) => {
    res.json({ message: 'Server running' });
});

app.get('/notifications', async (req, res) => {
    try {
        const data = await getTopNotifications();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch notifications" });
    }
});

app.listen(3001, () => {
    console.log('Server running on port 3001');
});