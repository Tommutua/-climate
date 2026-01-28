// server/server.js - FINAL CORRECTED VERSION
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// ====================
// MIDDLEWARE
// ====================
app.use(cors());
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});

// ====================
// API ROUTES
// ====================

// Health Check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        service: 'Climate Solver API',
        timestamp: new Date().toISOString()
    });
});

// Current Weather
app.get('/api/weather/current', (req, res) => {
    const data = {
        success: true,
        location: req.query.city || 'Nairobi, Kenya',
        current: {
            temp: 25,
            feels_like: 27,
            humidity: 65,
            wind_speed: 12,
            weather: [{ main: 'Clear', description: 'clear sky' }]
        }
    };
    res.json(data);
});

// Location Search
app.get('/api/location/search', (req, res) => {
    const results = [
        { name: 'Nairobi, Kenya', lat: -1.286389, lon: 36.817223 },
        { name: 'London, UK', lat: 51.5074, lon: -0.1278 }
    ];
    res.json({ success: true, results: results });
});

// ====================
// STATIC FILES
// ====================
// Serve JavaScript, CSS, images from public folder
app.use('/js', express.static(path.join(__dirname, '..', 'public', 'js')));
app.use('/css', express.static(path.join(__dirname, '..', 'public', 'css')));
app.use('/images', express.static(path.join(__dirname, '..', 'public', 'images')));

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Catch-all route for frontend (SPA support)
app.get('*', (req, res) => {
    // If it's an API request, return 404
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ error: 'API endpoint not found' });
    }
    
    // Otherwise serve the frontend
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// ====================
// START SERVER
// ====================
app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('✅ SERVER STARTED SUCCESSFULLY');
    console.log(`📡 Port: ${PORT}`);
    console.log(`🌐 Frontend: http://localhost:${PORT}`);
    console.log(`📊 API Health: http://localhost:${PORT}/api/health`);
    console.log('='.repeat(50));
    console.log('\nDebug info:');
    console.log('- Server folder:', __dirname);
    console.log('- Public folder:', path.join(__dirname, '..', 'public'));
    console.log('- Index.html path:', path.join(__dirname, '..', 'public', 'index.html'));
});