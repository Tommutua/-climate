// public/js/map/mapService.js
import Config from '../config.js';

class MapService {
    constructor() {
        this.map = null;
        this.marker = null;
        this.currentLayer = 'streets';
        this.isInitialized = false;
        
        // Map layers configuration
        this.layers = {
            streets: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            satellite: 'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
            terrain: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
            dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
        };
        
        this.attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
    }

    // Initialize the map
    initMap(lat = -1.286389, lon = 36.817223, zoom = 10) {
        try {
            // Create map if not exists
            if (!this.map) {
                this.map = L.map('map').setView([lat, lon], zoom);
                
                // Add default layer
                this.addLayer(this.currentLayer);
                
                // Add click event
                this.map.on('click', (e) => this.onMapClick(e));
                
                // Add move event to update coordinates
                this.map.on('move', () => this.updateCoordinates());
                
                // Add marker at initial position
                this.addMarker(lat, lon, 'Initial Location');
                
                console.log('✅ Map initialized');
                this.isInitialized = true;
            }
            
            return this.map;
        } catch (error) {
            console.error('Map initialization error:', error);
            return null;
        }
    }

    // Add layer to map
    addLayer(layerName) {
        if (!this.map) return;
        
        // Remove existing layers
        if (this.currentLayer) {
            this.map.eachLayer((layer) => {
                if (layer._url) {
                    this.map.removeLayer(layer);
                }
            });
        }
        
        // Add new layer
        const layerUrl = this.layers[layerName] || this.layers.streets;
        L.tileLayer(layerUrl, {
            attribution: this.attribution,
            maxZoom: 19,
            subdomains: layerName === 'satellite' ? ['mt0', 'mt1', 'mt2', 'mt3'] : ['a', 'b', 'c']
        }).addTo(this.map);
        
        this.currentLayer = layerName;
    }

    // Add marker to map
    addMarker(lat, lon, title = 'Location', draggable = true) {
        if (!this.map) return null;
        
        // Remove existing marker
        if (this.marker) {
            this.map.removeLayer(this.marker);
        }
        
        // Create new marker
        this.marker = L.marker([lat, lon], {
            draggable: draggable,
            title: title
        }).addTo(this.map);
        
        // Add popup
        this.marker.bindPopup(`<b>${title}</b><br>Lat: ${lat.toFixed(4)}<br>Lon: ${lon.toFixed(4)}`).openPopup();
        
        // Add drag event
        this.marker.on('dragend', (event) => {
            const position = event.target.getLatLng();
            this.updateMarkerPosition(position.lat, position.lng);
        });
        
        return this.marker;
    }

    // Update marker position
    updateMarkerPosition(lat, lon) {
        if (!this.marker) return;
        
        this.marker.setLatLng([lat, lon]);
        this.updateCoordinates(lat, lon);
        
        // Update popup
        this.marker.getPopup().setContent(
            `<b>Selected Location</b><br>Lat: ${lat.toFixed(4)}<br>Lon: ${lon.toFixed(4)}`
        );
    }

    // Handle map click
    onMapClick(e) {
        const { lat, lng } = e.latlng;
        this.updateMarkerPosition(lat, lng);
        this.map.panTo([lat, lng]);
    }

    // Update displayed coordinates
    updateCoordinates(lat = null, lon = null) {
        if (!this.map && !lat) return;
        
        const center = lat ? { lat, lng: lon } : this.map.getCenter();
        
        document.getElementById('map-lat').textContent = center.lat.toFixed(4);
        document.getElementById('map-lon').textContent = center.lng.toFixed(4);
    }

    // Get current map coordinates
    getCurrentCoordinates() {
        if (!this.map) return Config.DEFAULT_LOCATION;
        
        const center = this.map.getCenter();
        return {
            lat: center.lat,
            lon: center.lng
        };
    }

    // Switch map layer
    switchLayer() {
        const layerOrder = ['streets', 'satellite', 'terrain', 'dark'];
        const currentIndex = layerOrder.indexOf(this.currentLayer);
        const nextIndex = (currentIndex + 1) % layerOrder.length;
        const nextLayer = layerOrder[nextIndex];
        
        this.addLayer(nextLayer);
        
        // Update button text
        const layerBtn = document.getElementById('map-layer-btn');
        if (layerBtn) {
            layerBtn.textContent = `🗺️ ${nextLayer.charAt(0).toUpperCase() + nextLayer.slice(1)}`;
        }
        
        return nextLayer;
    }

    // Locate user on map
    locateUser() {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser');
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                
                if (this.map) {
                    this.map.setView([latitude, longitude], 13);
                    this.addMarker(latitude, longitude, 'Your Location');
                    this.updateCoordinates(latitude, longitude);
                }
            },
            (error) => {
                console.error('Geolocation error:', error);
                alert('Unable to get your location. Please check permissions.');
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    }

    // Search for location on map
    async searchOnMap(query) {
        try {
            // Use Nominatim for geocoding (free OpenStreetMap service)
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`
            );
            
            const results = await response.json();
            
            if (results.length > 0) {
                const { lat, lon, display_name } = results[0];
                const latitude = parseFloat(lat);
                const longitude = parseFloat(lon);
                
                if (this.map) {
                    this.map.setView([latitude, longitude], 12);
                    this.addMarker(latitude, longitude, display_name);
                    this.updateCoordinates(latitude, longitude);
                    
                    return {
                        success: true,
                        location: display_name,
                        lat: latitude,
                        lon: longitude
                    };
                }
            }
            
            return { success: false, error: 'Location not found' };
            
        } catch (error) {
            console.error('Map search error:', error);
            return { success: false, error: 'Search failed' };
        }
    }

    // Add weather overlay (temperature, rainfall, etc.)
    addWeatherOverlay(weatherData) {
        if (!this.map || !weatherData) return;
        
        // Create temperature circle
        if (weatherData.current && this.marker) {
            const temp = weatherData.current.temp;
            const tempColor = this.getTemperatureColor(temp);
            
            // Add temperature circle
            L.circle(this.marker.getLatLng(), {
                color: tempColor,
                fillColor: tempColor,
                fillOpacity: 0.2,
                radius: 5000 // 5km radius
            }).addTo(this.map).bindTooltip(`Temp: ${temp}°C`);
            
            // Add wind direction arrow if available
            if (weatherData.current.wind_deg && weatherData.current.wind_speed) {
                this.addWindArrow(weatherData.current);
            }
        }
    }

    // Get color based on temperature
    getTemperatureColor(temp) {
        if (temp < 0) return '#0000FF'; // Blue for cold
        if (temp < 10) return '#4169E1'; // Royal Blue
        if (temp < 20) return '#32CD32'; // Lime Green
        if (temp < 30) return '#FFA500'; // Orange
        return '#FF0000'; // Red for hot
    }

    // Add wind direction arrow
    addWindArrow(weather) {
        if (!this.marker || !weather.wind_deg) return;
        
        const arrow = L.marker(this.marker.getLatLng(), {
            icon: L.divIcon({
                className: 'wind-arrow',
                html: `<div style="transform: rotate(${weather.wind_deg}deg);">↑</div>`,
                iconSize: [30, 30]
            })
        }).addTo(this.map);
        
        arrow.bindTooltip(`Wind: ${weather.wind_speed} km/h, ${weather.wind_deg}°`);
    }

    // Clear all overlays
    clearOverlays() {
        if (!this.map) return;
        
        this.map.eachLayer((layer) => {
            if (layer instanceof L.Circle || layer._icon?.className === 'wind-arrow') {
                this.map.removeLayer(layer);
            }
        });
    }

    // Export map as image
    exportMap() {
        if (!this.map) return;
        
        // In a real implementation, you would use leaflet-image plugin
        alert('Map export feature requires additional setup. Coming soon!');
    }
}

export default MapService;