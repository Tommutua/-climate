// Weather API service
import Config from '../config.js';

class WeatherService {
    constructor() {
        this.baseUrl = Config.API_BASE;
    }

    // Get current weather
    async getCurrentWeather(lat, lon, city = '') {
        try {
            const response = await fetch(
                `${this.baseUrl}/weather/current?lat=${lat}&lon=${lon}&city=${encodeURIComponent(city)}`
            );
            return await response.json();
        } catch (error) {
            console.error('Weather fetch error:', error);
            return this.getDemoWeather(lat, lon, city);
        }
    }

    // Get forecast
    async getForecast(lat, lon, days = 7) {
        try {
            const response = await fetch(
                `${this.baseUrl}/weather/forecast?lat=${lat}&lon=${lon}&days=${days}`
            );
            return await response.json();
        } catch (error) {
            console.error('Forecast fetch error:', error);
            return this.getDemoForecast(days);
        }
    }

    // Search locations
    async searchLocations(query) {
        try {
            const response = await fetch(
                `${this.baseUrl}/location/search?q=${encodeURIComponent(query)}`
            );
            return await response.json();
        } catch (error) {
            console.error('Location search error:', error);
            return this.getDemoSearchResults(query);
        }
    }

    // Get solar data
    async getSolarData(lat, lon) {
        try {
            const response = await fetch(
                `${this.baseUrl}/solar?lat=${lat}&lon=${lon}`
            );
            return await response.json();
        } catch (error) {
            console.error('Solar data error:', error);
            return this.getDemoSolarData();
        }
    }

    // Demo data fallbacks
    getDemoWeather(lat, lon, city) {
        return {
            success: true,
            source: 'demo',
            location: city || 'Demo Location',
            coordinates: { lat, lon },
            current: {
                temp: 25 + (Math.random() * 10 - 5),
                feels_like: 27 + (Math.random() * 8 - 4),
                humidity: 60 + Math.floor(Math.random() * 30),
                pressure: 1013,
                wind_speed: 10 + Math.floor(Math.random() * 15),
                wind_deg: Math.floor(Math.random() * 360),
                weather: [{ 
                    main: Math.random() > 0.7 ? 'Rain' : Math.random() > 0.5 ? 'Clouds' : 'Clear',
                    description: 'demo weather',
                    icon: '01d'
                }],
                rain: Math.random() > 0.7 ? { '1h': Math.floor(Math.random() * 10) } : { '1h': 0 }
            }
        };
    }

    getDemoForecast(days) {
        const forecast = [];
        for (let i = 0; i < days; i++) {
            forecast.push({
                date: new Date(Date.now() + i * 86400000).toISOString().split('T')[0],
                temp: { day: 22 + Math.floor(Math.random() * 10), min: 18, max: 28 },
                weather: { main: i % 3 === 0 ? 'Rain' : 'Clear' },
                rain: i % 3 === 0 ? Math.floor(Math.random() * 10) : 0
            });
        }
        return { success: true, forecast };
    }

    getDemoSearchResults(query) {
        const allLocations = [
            { name: 'Nairobi, Kenya', lat: -1.286389, lon: 36.817223 },
            { name: 'London, UK', lat: 51.5074, lon: -0.1278 },
            { name: 'New York, USA', lat: 40.7128, lon: -74.0060 }
        ];
        const results = allLocations.filter(loc => 
            loc.name.toLowerCase().includes(query.toLowerCase())
        );
        return { success: true, results };
    }

    getDemoSolarData() {
        return {
            success: true,
            today: {
                peak_sun_hours: 5.2,
                estimated_generation: '32 kWh',
                efficiency: '85%'
            }
        };
    }
}

export default WeatherService;