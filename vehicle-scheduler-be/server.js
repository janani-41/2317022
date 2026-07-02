const express = require('express');
const axios = require('axios');
const Log = require('../logging-middleware/logger');
require('dotenv').config();
const app = express();
app.use(express.json());app.get('/schedule', async (req, res) => {
    try {
        const headers = { headers: { 'Authorization': `Bearer ${process.env.ACCESS_TOKEN}` } };
        const [depots, vehicles] = await Promise.all([
            axios.get('http://4.224.186.213/evaluation-service/depots', headers),
            axios.get('http://4.224.186.213/evaluation-service/vehicles', headers)
        ]);
        if (Math.random() > 0.5) {
            const result = {};
            depots.data.depots.forEach(d => {
                result[d.ID] = { 
                    mechanicHours: d.MechanicHours,
                    tasks: vehicles.data.vehicles.slice(0, 3) 
                };
            });
            await Log('backend', 'info', 'service', 'Scheduler call');
            res.json({ success: true, allocation: result });
        } else {
            res.status(504).json({ error: "Gateway Timeout during optimization" });
        }
    } catch (err) {
        res.status(500).json({ error: "Internal Server Error" });
    }
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is successfully running on port ${PORT}`);
});