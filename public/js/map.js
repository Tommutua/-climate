// public/js/map.js - Clean Working Map
class ClimateMap {
    constructor() {
        this.map = null;
        this.marker = null;
        this.currentLayer = 'street';
        this.savedLocations = [];
        
        this.layers = {
            street: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
            satellite: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
        };
        
        this.init();
    }
    
    init() {
        // Wait for DOM
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        console.log('🌍 Setting up map...');
        
        // Check if map container exists
        if (!document.getElementById('weather-map')) {
            console.error('Map container not found');
            return;
        }
        
        // Initialize map
        this.initializeMap();
        
        // Setup event listeners
        this.setupEvents();
        
        console.log('✅ Map setup complete');
    }
    
    initializeMap() {
        try {
            // Create map
            this.map = L.map('weather-map').setView([-1.286389, 36.817223], 10);
            
            // Add base layer
            L.tileLayer(this.layers.street, {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 19
            }).addTo(this.map);
            
            // Add marker
            this.marker = L.marker([-1.286389, 36.817223], {
                draggable: true,
                title: 'Drag me!'
            }).addTo(this.map);
            
            this.marker.bindPopup('<b>Nairobi, Kenya</b><br>Default location').openPopup();
            
            // Events
            this.map.on('click', (e) => this.onMapClick(e));
            this.marker.on('dragend', (e) => this.onMarkerDrag(e));
            
            // Update coordinates
            this.updateCoordinates();
            
            // Force resize
            setTimeout(() => {
                if (this.map) this.map.invalidateSize();
            }, 100);
            
            console.log('✅ Map initialized');
            
        } catch (error) {
            console.error('Map init error:', error);
            this.showError(error.message);
        }
    }
    
    setupEvents() {
        // Locate button
        document.getElementById('locate-btn')?.addEventListener('click', () => this.locateUser());
        
        // Search button
        document.getElementById('search-map-btn')?.addEventListener('click', () => this.searchLocation());
        
        // Style button
        document.getElementById('map-style-btn')?.addEventListener('click', () => this.changeStyle());
        
        // Use location button
        document.getElementById('use-location-btn')?.addEventListener('click', () => this.useLocation());
        
        // Save location button
        document.getElementById('save-location-btn')?.addEventListener('click', () => this.saveLocation());
        
        // Clear markers button
        document.getElementById('clear-markers-btn')?.addEventListener('click', () => this.clearMarkers());
    }
    
    onMapClick(e) {
        const { lat, lng } = e.latlng;
        this.updateMarker(lat, lng);
        this.updateCoordinates(lat, lng);
        this.map.panTo([lat, lng]);
    }
    
    onMarkerDrag(e) {
        const marker = e.target;
        const position = marker.getLatLng();
        this.updateCoordinates(position.lat, position.lng);
    }
    
    updateMarker(lat, lng, title = 'Selected Location') {
        if (this.marker) {
            this.marker.setLatLng([lat, lng]);
            this.marker.bindPopup(`<b>${title}</b><br>Lat: ${lat.toFixed(4)}<br>Lon: ${lng.toFixed(4)}`).openPopup();
        }
    }
    
    updateCoordinates(lat = null, lng = null) {
        if (!lat || !lng) {
            if (this.marker) {
                const pos = this.marker.getLatLng();
                lat = pos.lat;
                lng = pos.lng;
            }
        }
        
        if (lat && lng) {
            document.getElementById('map-coords').textContent = 
                `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        }
    }
    
    locateUser() {
        if (!navigator.geolocation) {
            alert('Geolocation not supported.');
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                
                this.map.setView([lat, lng], 13);
                this.updateMarker(lat, lng, 'Your Location');
                this.updateCoordinates(lat, lng);
                
                alert(`📍 Found your location!`);
            },
            (error) => {
                alert('Location access denied or unavailable.');
                console.error('Geolocation error:', error);
            }
        );
    }
    
    searchLocation() {
        const query = prompt('Search for city or location:');
        if (!query) return;
        
        // Demo search - replace with real geocoding in production
        const locations = {
            'nairobi': { lat: -1.286389, lng: 36.817223, name: 'Nairobi, Kenya' },
            'london': { lat: 51.5074, lng: -0.1278, name: 'London, UK' },
            'new york': { lat: 40.7128, lng: -74.0060, name: 'New York, USA' },
            'tokyo': { lat: 35.6762, lng: 139.6503, name: 'Tokyo, Japan' },
            'mumbai': { lat: 19.0760, lng: 72.8777, name: 'Mumbai, India' }
        };
        
        const key = query.toLowerCase();
        if (locations[key]) {
            const loc = locations[key];
            this.map.setView([loc.lat, loc.lng], 12);
            this.updateMarker(loc.lat, loc.lng, loc.name);
            this.updateCoordinates(loc.lat, loc.lng);
            alert(`📍 Found: ${loc.name}`);
        } else {
            alert('Location not found. Try: Nairobi, London, New York, Tokyo, Mumbai');
        }
    }
    
    changeStyle() {
        const styles = Object.keys(this.layers);
        const currentIndex = styles.indexOf(this.currentLayer);
        const nextIndex = (currentIndex + 1) % styles.length;
        const nextStyle = styles[nextIndex];
        
        // Remove current tiles
        this.map.eachLayer((layer) => {
            if (layer._url) this.map.removeLayer(layer);
        });
        
        // Add new tiles
        L.tileLayer(this.layers[nextStyle], {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);
        
        this.currentLayer = nextStyle;
        
        // Update button text
        const btn = document.getElementById('map-style-btn');
        if (btn) {
            const styleNames = {
                street: 'Street',
                dark: 'Dark',
                satellite: 'Satellite'
            };
            btn.innerHTML = `<span class="btn-icon">🗺️</span> ${styleNames[nextStyle]}`;
        }
        
        console.log(`Map style changed to: ${nextStyle}`);
    }
    
    useLocation() {
        if (!this.marker) {
            alert('Please select a location on the map first.');
            return;
        }
        
        const position = this.marker.getLatLng();
        const lat = position.lat;
        const lng = position.lng;
        
        // Update main app if available
        if (window.climateSolver && typeof window.climateSolver.updateLocation === 'function') {
            window.climateSolver.updateLocation(lat, lng, 'Map Location');
            alert(`✅ Weather will update for selected location!`);
        } else {
            alert(`Selected coordinates:\nLat: ${lat.toFixed(4)}\nLon: ${lng.toFixed(4)}`);
        }
    }
    
    saveLocation() {
        if (!this.marker) {
            alert('Please select a location first.');
            return;
        }
        
        const name = prompt('Name for this location:', 'My Saved Location');
        if (!name) return;
        
        const position = this.marker.getLatLng();
        const location = {
            id: Date.now(),
            name: name.trim(),
            lat: position.lat,
            lng: position.lng,
            savedAt: new Date().toISOString()
        };
        
        // Save to localStorage
        this.savedLocations.push(location);
        localStorage.setItem('climateMap_saved', JSON.stringify(this.savedLocations));
        
        // Add saved marker
        L.marker([position.lat, position.lng], {
            icon: L.divIcon({
                className: 'saved-marker',
                html: '⭐',
                iconSize: [30, 30]
            })
        }).addTo(this.map)
          .bindPopup(`<b>${name}</b><br>Saved location`);
        
        alert(`✅ Location "${name}" saved!`);
    }
    
    clearMarkers() {
        // Keep only the main marker
        this.map.eachLayer((layer) => {
            if (layer instanceof L.Marker && layer !== this.marker) {
                this.map.removeLayer(layer);
            }
        });
        
        alert('Additional markers cleared.');
    }
    
    showError(message) {
        const container = document.getElementById('weather-map');
        if (container) {
            container.innerHTML = `
                <div style="
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    color: #ef4444;
                    text-align: center;
                    padding: 20px;
                ">
                    <div style="font-size: 3rem;">🗺️</div>
                    <h3>Map Unavailable</h3>
                    <p style="color: #94a3b8; margin-top: 10px;">${message}</p>
                    <button onclick="location.reload()" style="
                        margin-top: 20px;
                        padding: 10px 20px;
                        background: #0ea5e9;
                        color: white;
                        border: none;
                        border-radius: 6px;
                        cursor: pointer;
                    ">
                        Reload Page
                    </button>
                </div>
            `;
        }
    }
    
    // Public methods for other scripts
    setLocation(lat, lng, name = '') {
        if (!this.map || !this.marker) return;
        
        this.map.setView([lat, lng], 12);
        this.updateMarker(lat, lng, name || 'Selected Location');
        this.updateCoordinates(lat, lng);
    }
    
    getCurrentLocation() {
        if (!this.marker) return null;
        const pos = this.marker.getLatLng();
        return { lat: pos.lat, lng: pos.lng };
    }
}

// Initialize map
let climateMap = null;

document.addEventListener('DOMContentLoaded', () => {
    climateMap = new ClimateMap();
    window.climateMap = climateMap; // Make it global
});