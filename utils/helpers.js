// Utility functions
const Helpers = {
    // Format temperature
    formatTemp: (temp, unit = 'C') => {
        if (unit === 'F') {
            return `${Math.round((temp * 9/5) + 32)}°F`;
        }
        return `${Math.round(temp)}°C`;
    },

    // Format wind direction
    getWindDirection: (degrees) => {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const index = Math.round(degrees / 45) % 8;
        return directions[index];
    },

    // Format date
    formatDate: (date, format = 'full') => {
        const d = new Date(date);
        if (format === 'short') {
            return d.toLocaleDateString();
        } else if (format === 'time') {
            return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
        return d.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // Calculate farming conditions
    calculateFarmingConditions: (weather) => {
        let score = 5;
        if (weather.temp > 18 && weather.temp < 28) score += 2;
        if (weather.humidity > 60 && weather.humidity < 80) score += 1;
        if (weather.wind_speed < 15) score += 1;
        if (weather.rain && weather.rain['1h'] > 2) score += 1;
        return Math.min(score, 10);
    },

    // Calculate fishing conditions
    calculateFishingConditions: (weather) => {
        let score = 5;
        if (weather.wind_speed < 10) score += 2;
        if (weather.temp > 20 && weather.temp < 28) score += 2;
        if (!weather.rain) score += 1;
        if (weather.clouds < 50) score += 1;
        return Math.min(score, 10);
    },

    // Get weather advice
    getWeatherAdvice: (weather) => {
        if (weather.temp > 30) return 'Hot day. Stay hydrated!';
        if (weather.temp < 10) return 'Cold day. Dress warmly!';
        if (weather.rain && weather.rain['1h'] > 5) return 'Rain expected. Carry an umbrella!';
        if (weather.wind_speed > 30) return 'Windy conditions. Secure outdoor items!';
        return 'Perfect weather for outdoor activities!';
    }
};

export default Helpers;