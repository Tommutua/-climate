// server/simple-server.js - MINIMAL WORKING BACKEND
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, '..', 'public')));

// API Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Simple server working' });
});

app.get('/api/weather/current', (req, res) => {
    res.json({
        success: true,
        location: 'Nairobi, Kenya',
        current: {
            temp: 25,
            feels_like: 27,
            humidity: 65,
            wind_speed: 12,
            weather: [{ main: 'Clear', description: 'clear sky' }]
        }
    });
});

app.get('/api/location/search', (req, res) => {
    const results = [
        { name: 'Nairobi, Kenya', lat: -1.286389, lon: 36.817223 },
        { name: 'London, UK', lat: 51.5074, lon: -0.1278 }
    ];
    res.json({ success: true, results });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Simple server: http://localhost:${PORT}`);
    console.log(`📊 API Health: http://localhost:${PORT}/api/health`);
});