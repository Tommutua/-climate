// public/js/map/mapUI.js
import MapService from './mapService.js';

class MapUI {
    constructor(climateSolver) {
        this.mapService = new MapService();
        this.climateSolver = climateSolver;
        this.isMapVisible = false;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        
        // Initialize map when map container becomes visible
        this.observeMapContainer();
    }

    setupEventListeners() {
        // Map control buttons
        document.getElementById('map-locate-btn')?.addEventListener('click', () => {
            this.mapService.locateUser();
        });

        document.getElementById('map-search-btn')?.addEventListener('click', () => {
            this.showSearchDialog();
        });

        document.getElementById('map-layer-btn')?.addEventListener('click', () => {
            this.mapService.switchLayer();
        });

        // Map action buttons
        document.getElementById('use-map-location')?.addEventListener('click', () => {
            this.useMapLocation();
        });

        document.getElementById('save-map-location')?.addEventListener('click', () => {
            this.saveMapLocation();
        });

        // Toggle map visibility
        document.getElementById('toggle-map-btn')?.addEventListener('click', () => {
            this.toggleMap();
        });
    }

    observeMapContainer() {
        const mapContainer = document.getElementById('map');
        if (!mapContainer) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.mapService.isInitialized) {
                    // Initialize map when it becomes visible
                    this.initializeMap();
                }
            });
        }, { threshold: 0.1 });

        observer.observe(mapContainer);
    }

    initializeMap() {
        const { lat, lon } = this.climateSolver.currentLocation;
        this.mapService.initMap(lat, lon, 10);
        
        // Add weather overlay if data exists
        if (this.climateSolver.weatherData) {
            setTimeout(() => {
                this.mapService.addWeatherOverlay(this.climateSolver.weatherData);
            }, 1000);
        }
    }

    showSearchDialog() {
        const query = prompt('Enter location to search on map:');
        if (query && query.trim()) {
            this.mapService.searchOnMap(query.trim()).then(result => {
                if (result.success) {
                    // Update main app location if user confirms
                    if (confirm(`Found: ${result.location}\nUse this location?`)) {
                        this.climateSolver.currentLocation = {
                            lat: result.lat,
                            lon: result.lon,
                            name: result.location
                        };
                        this.climateSolver.loadInitialData();
                    }
                } else {
                    alert('Location not found. Please try a different search.');
                }
            });
        }
    }

    useMapLocation() {
        const coords = this.mapService.getCurrentCoordinates();
        
        // Get location name using reverse geocoding
        this.reverseGeocode(coords.lat, coords.lng).then(locationName => {
            this.climateSolver.currentLocation = {
                lat: coords.lat,
                lon: coords.lng,
                name: locationName || `Location (${coords.lat.toFixed(2)}, ${coords.lng.toFixed(2)})`
            };
            
            this.climateSolver.loadInitialData();
            
            // Update map marker and add weather overlay
            this.mapService.addMarker(coords.lat, coords.lng, locationName);
            
            alert(`Location updated to: ${locationName || 'selected coordinates'}`);
        });
    }

    async reverseGeocode(lat, lon) {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10`
            );
            
            const data = await response.json();
            return data.display_name || '';
        } catch (error) {
            console.error('Reverse geocoding error:', error);
            return '';
        }
    }

    saveMapLocation() {
        const coords = this.mapService.getCurrentCoordinates();
        const name = prompt('Enter a name for this location:');
        
        if (name && name.trim()) {
            const location = {
                name: name.trim(),
                lat: coords.lat,
                lon: coords.lng,
                savedAt: new Date().toISOString()
            };
            
            // Save to localStorage
            this.saveToLocalStorage(location);
            alert(`Location "${name}" saved!`);
        }
    }

    saveToLocalStorage(location) {
        try {
            const savedLocations = JSON.parse(localStorage.getItem('climateSolver_savedLocations') || '[]');
            savedLocations.push(location);
            localStorage.setItem('climateSolver_savedLocations', JSON.stringify(savedLocations));
        } catch (error) {
            console.error('Error saving location:', error);
        }
    }

    toggleMap() {
        const mapContainer = document.querySelector('.map-container');
        if (!mapContainer) return;
        
        this.isMapVisible = !this.isMapVisible;
        mapContainer.style.display = this.isMapVisible ? 'block' : 'none';
        
        // Initialize map if showing for first time
        if (this.isMapVisible && !this.mapService.isInitialized) {
            setTimeout(() => this.initializeMap(), 100);
        }
        
        // Resize map when shown
        if (this.isMapVisible && this.mapService.map) {
            setTimeout(() => {
                this.mapService.map.invalidateSize();
            }, 300);
        }
    }

    // Update map with new weather data
    updateMapWithWeather(weatherData) {
        if (!this.mapService.isInitialized) return;
        
        // Clear old overlays
        this.mapService.clearOverlays();
        
        // Add new weather overlay
        setTimeout(() => {
            this.mapService.addWeatherOverlay(weatherData);
        }, 500);
    }

    // Show saved locations on map
    showSavedLocations() {
        try {
            const savedLocations = JSON.parse(localStorage.getItem('climateSolver_savedLocations') || '[]');
            
            if (savedLocations.length === 0) {
                alert('No saved locations found.');
                return;
            }
            
            // Clear existing markers (except main marker)
            if (this.mapService.map) {
                this.mapService.map.eachLayer((layer) => {
                    if (layer instanceof L.Marker && layer !== this.mapService.marker) {
                        this.mapService.map.removeLayer(layer);
                    }
                });
            }
            
            // Add saved locations as markers
            savedLocations.forEach(location => {
                L.marker([location.lat, location.lng])
                    .addTo(this.mapService.map)
                    .bindPopup(`<b>${location.name}</b><br>Saved: ${new Date(location.savedAt).toLocaleDateString()}`)
                    .on('click', () => {
                        if (confirm(`Load ${location.name}?`)) {
                            this.climateSolver.currentLocation = location;
                            this.climateSolver.loadInitialData();
                        }
                    });
            });
            
            alert(`Showing ${savedLocations.length} saved locations on map.`);
            
        } catch (error) {
            console.error('Error showing saved locations:', error);
        }
    }
}

export default MapUI;