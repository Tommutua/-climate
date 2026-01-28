// Configuration for Climate Solver
const Config = {
    // API Configuration
    API_BASE: '/api',
    
    // Default location (Nairobi)
    DEFAULT_LOCATION: {
        lat: -1.286389,
        lon: 36.817223,
        name: 'Nairobi, Kenya'
    },
    
    // Weather icons mapping
    WEATHER_ICONS: {
        '01d': '☀️', '01n': '🌙',
        '02d': '⛅', '02n': '☁️',
        '03d': '☁️', '03n': '☁️',
        '04d': '☁️', '04n': '☁️',
        '09d': '🌧️', '09n': '🌧️',
        '10d': '🌦️', '10n': '🌧️',
        '11d': '⛈️', '11n': '⛈️',
        '13d': '❄️', '13n': '❄️',
        '50d': '🌫️', '50n': '🌫️'
    },
    
    // Dashboard configurations
    DASHBOARDS: {
        general: { name: 'General', icon: '🌤️' },
        farmer: { name: 'Farmer', icon: '🌾' },
        fisher: { name: 'Fisher', icon: '🎣' },
        solar: { name: 'Solar', icon: '☀️' }
    },
    
    // Timeframes
    TIMEFRAMES: ['now', 'today', 'week', 'history', 'custom']
};

export default Config;