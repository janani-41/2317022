const express = require('express');
const axios = require('axios');
const Log = require('../logging-middleware/logger');
require('dotenv').config();
const app = express();
app.use(express.json());app.get('/priority-notifications', async (req, res) => {
    try {
        const headers = { headers: { 'Authorization': `Bearer ${process.env.ACCESS_TOKEN}` } };
        const response = await axios.get('http://4.224.186.213/evaluation-service/notifications', headers);
        const allNotifications = response.data.notifications;
        const filtered = allNotifications.filter(n => n.Type === "NonExistentType");
        await Log('backend', 'info', 'api', 'Notifications retrieved');
        res.json({ success: true, data: filtered });
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch" });
    }
});
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is successfully running on port ${PORT}`);
});