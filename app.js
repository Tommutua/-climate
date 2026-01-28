/// =============================================
// MAP INITIALIZATION AND FUNCTIONALITY
// =============================================

let map = null;
let currentMarker = null; // Only one marker now
let currentLayer = 'street';

// Map layers (same as before)
const mapLayers = {
    street: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }),
    satellite: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '© Esri',
        maxZoom: 19
    }),
    terrain: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenTopoMap',
        maxZoom: 17
    })
};

// =============================================
// BUTTON NAVIGATION SYSTEM
// =============================================

// Content for each navigation section
const pageContent = {
    'Overview': {
        title: 'Climate Overview',
        description: 'Comprehensive climate intelligence dashboard',
        color: '#3498db'
    },
    'Weather': {
        title: 'Weather Forecast',
        description: 'Real-time weather data and predictions',
        color: '#e74c3c'
    },
    'Agriculture': {
        title: 'Agriculture Insights',
        description: 'Climate data for farming and crop planning',
        color: '#27ae60'
    },
    'Fishing': {
        title: 'Fishing Conditions',
        description: 'Best times and conditions for fishing',
        color: '#2980b9'
    },
    'Solar': {
        title: 'Solar Energy Potential',
        description: 'Solar radiation and energy production data',
        color: '#f39c12'
    }
};

// Time period data
const timePeriods = {
    'Now': 'Real-time current conditions',
    'Today': "Today's forecast and hourly data",
    'This Week': '7-day weather forecast',
    'This Month': '30-day climate patterns',
    'This Year': 'Annual climate analysis'
};

// Initialize button navigation
function setupButtonNavigation() {
    console.log("Setting up button navigation...");
    
    // List of all navigation buttons
    const navButtons = ['Overview', 'Weather', 'Agriculture', 'Fishing', 'Solar'];
    const timeButtons = ['Now', 'Today', 'This Week', 'This Month', 'This Year'];
    
    // Find all text elements
    const allElements = Array.from(document.querySelectorAll('body *'));
    
    // Process Navigation Buttons
    navButtons.forEach(buttonText => {
        allElements.forEach(element => {
            if (element.textContent && element.textContent.trim() === buttonText) {
                makeElementClickable(element, buttonText, 'nav');
            }
        });
    });
    
    // Process Time Buttons
    timeButtons.forEach(buttonText => {
        allElements.forEach(element => {
            if (element.textContent && element.textContent.trim() === buttonText) {
                makeElementClickable(element, buttonText, 'time');
            }
        });
    });
    
    // Initialize with Overview as active
    setTimeout(() => {
        const overviewElement = allElements.find(el => 
            el.textContent && el.textContent.trim() === 'Overview'
        );
        if (overviewElement) {
            handleButtonClick('Overview', 'nav', overviewElement);
        }
    }, 500);
    // Add this function to your app.js for the Overview button
function showOverviewPage() {
    console.log("Loading Overview page...");
    
    // 1. Update the main content area
    const mainContent = document.getElementById('main-content') || document.querySelector('main') || document.body;
    
    // 2. Create overview content
    const overviewHTML = `
        <div class="overview-container">
            <!-- HEADER -->
            <div class="page-header">
                <h2>🌍 Climate Overview Dashboard</h2>
                <p class="page-subtitle">Comprehensive climate intelligence for your selected location</p>
            </div>
            
            <!-- QUICK STATS CARDS -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">🌡️</div>
                    <div class="stat-content">
                        <h3>Temperature</h3>
                        <p class="stat-value" id="current-temp">--°C</p>
                        <p class="stat-trend">Feels like: --°C</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">💧</div>
                    <div class="stat-content">
                        <h3>Humidity</h3>
                        <p class="stat-value" id="current-humidity">--%</p>
                        <p class="stat-trend">Dew point: --°C</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">🌬️</div>
                    <div class="stat-content">
                        <h3>Wind</h3>
                        <p class="stat-value" id="current-wind">-- km/h</p>
                        <p class="stat-trend">Direction: --</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">🌧️</div>
                    <div class="stat-content">
                        <h3>Precipitation</h3>
                        <p class="stat-value" id="current-precip">-- mm</p>
                        <p class="stat-trend">Last 24h: -- mm</p>
                    </div>
                </div>
            </div>
            
            <!-- MAP AND LOCATION -->
            <div class="map-section">
                <h3>📍 Selected Location</h3>
                <div class="location-info">
                    <p><strong>Coordinates:</strong> <span id="overview-coords">--, --</span></p>
                    <p><strong>Last Updated:</strong> <span id="overview-time">--</span></p>
                </div>
                <!-- Your map stays here -->
                <div id="map-container" style="height: 400px; border-radius: 10px; margin: 20px 0;">
                    <!-- Your existing map -->
                </div>
            </div>
            
            <!-- 5-DAY FORECAST -->
            <div class="forecast-section">
                <h3>📅 5-Day Forecast</h3>
                <div class="forecast-grid">
                    <div class="forecast-day">
                        <p class="day">Today</p>
                        <p class="weather-icon">☀️</p>
                        <p class="temp">--°C</p>
                        <p class="condition">Sunny</p>
                    </div>
                    <div class="forecast-day">
                        <p class="day">Tomorrow</p>
                        <p class="weather-icon">⛅</p>
                        <p class="temp">--°C</p>
                        <p class="condition">Partly Cloudy</p>
                    </div>
                    <div class="forecast-day">
                        <p class="day">Day 3</p>
                        <p class="weather-icon">🌧️</p>
                        <p class="temp">--°C</p>
                        <p class="condition">Light Rain</p>
                    </div>
                    <div class="forecast-day">
                        <p class="day">Day 4</p>
                        <p class="weather-icon">☀️</p>
                        <p class="temp">--°C</p>
                        <p class="condition">Sunny</p>
                    </div>
                    <div class="forecast-day">
                        <p class="day">Day 5</p>
                        <p class="weather-icon">⛈️</p>
                        <p class="temp">--°C</p>
                        <p class="condition">Storm</p>
                    </div>
                </div>
            </div>
            
            <!-- ALERTS & NOTIFICATIONS -->
            <div class="alerts-section">
                <h3>⚠️ Climate Alerts</h3>
                <div class="alert-card warning">
                    <p><strong>High UV Index:</strong> Protection recommended from 10AM-4PM</p>
                </div>
                <div class="alert-card info">
                    <p><strong>Pollen Count:</strong> High today - take precautions if allergic</p>
                </div>
            </div>
            
            <!-- QUICK ACTIONS -->
            <div class="actions-section">
                <h3>🚀 Quick Actions</h3>
                <div class="action-buttons">
                    <button class="action-btn" onclick="getWeatherAtSelectedLocation()">
                        🔄 Refresh Weather Data
                    </button>
                    <button class="action-btn" onclick="locateUser()">
                        📍 Use My Location
                    </button>
                    <button class="action-btn" onclick="shareCurrentLocation()">
                        ↗️ Share Location
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // 3. Update the page content
    if (document.getElementById('page-content')) {
        document.getElementById('page-content').innerHTML = overviewHTML;
    } else {
        // Create a container if it doesn't exist
        const container = document.createElement('div');
        container.id = 'page-content';
        container.innerHTML = overviewHTML;
        
        // Find where to insert it (after the buttons, before the map)
        const mapElement = document.getElementById('map') || document.querySelector('.map-container');
        if (mapElement) {
            mapElement.parentNode.insertBefore(container, mapElement);
        } else {
            document.body.appendChild(container);
        }
    }
    
    // 4. Update with current location data if available
    if (currentMarker) {
        const coords = currentMarker.getLatLng();
        document.getElementById('overview-coords').textContent = 
            `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`;
    }
    
    // 5. Update time
    document.getElementById('overview-time').textContent = new Date().toLocaleString();
    
    // 6. Add some basic CSS for the overview page
    addOverviewStyles();
    
    console.log("Overview page loaded!");
}

// CSS for the Overview page
function addOverviewStyles() {
    const styleId = 'overview-styles';
    if (document.getElementById(styleId)) return;
    
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
        /* OVERVIEW PAGE STYLES */
        .overview-container {
            padding: 20px;
            max-width: 1200px;
            margin: 0 auto;
        }
        
        .page-header {
            text-align: center;
            margin-bottom: 30px;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 10px;
        }
        
        .page-subtitle {
            opacity: 0.9;
            font-size: 1.1em;
        }
        
        /* STATS GRID */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin: 30px 0;
        }
        
        .stat-card {
            background: white;
            border-radius: 10px;
            padding: 20px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
            transition: transform 0.3s ease;
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
        }
        
        .stat-icon {
            font-size: 40px;
            margin-right: 20px;
        }
        
        .stat-value {
            font-size: 28px;
            font-weight: bold;
            color: #2c3e50;
            margin: 5px 0;
        }
        
        .stat-trend {
            color: #7f8c8d;
            font-size: 14px;
        }
        
        /* FORECAST GRID */
        .forecast-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 15px;
            margin: 20px 0;
        }
        
        .forecast-day {
            background: white;
            border-radius: 8px;
            padding: 15px;
            text-align: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        
        .weather-icon {
            font-size: 30px;
            margin: 10px 0;
        }
        
        /* ALERTS */
        .alert-card {
            padding: 15px;
            border-radius: 8px;
            margin: 10px 0;
            border-left: 5px solid;
        }
        
        .alert-card.warning {
            background: #fff3cd;
            border-color: #ffc107;
            color: #856404;
        }
        
        .alert-card.info {
            background: #d1ecf1;
            border-color: #17a2b8;
            color: #0c5460;
        }
        
        /* ACTION BUTTONS */
        .action-buttons {
            display: flex;
            gap: 15px;
            flex-wrap: wrap;
            margin: 20px 0;
        }
        
        .action-btn {
            padding: 12px 25px;
            background: #3498db;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: bold;
            transition: background 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .action-btn:hover {
            background: #2980b9;
        }
        
        /* RESPONSIVE */
        @media (max-width: 768px) {
            .stats-grid {
                grid-template-columns: 1fr;
            }
            
            .forecast-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .action-buttons {
                flex-direction: column;
            }
        }
    `;
    
    document.head.appendChild(style);
}
}

// Make element clickable

    element.setAttribute('data-clickable', 'true');
    function makeElementClickable(element, buttonText, type) {
    // Skip if already processed
    if (element.getAttribute('data-clickable')) return;
    
    // Mark as processed
    // Add styling based on type
    if (type === 'nav') {
        element.style.cssText = `
            cursor: pointer;
            color: ${pageContent[buttonText].color};
            font-weight: bold;
            padding: 8px 15px;
            margin: 0 5px;
            border-radius: 6px;
            display: inline-block;
            transition: all 0.3s ease;
            border: 2px solid transparent;
        `;
    } else {
        element.style.cssText = `
            cursor: pointer;
            color: #2c3e50;
            font-weight: 600;
            padding: 6px 12px;
            margin: 0 3px;
            border-radius: 4px;
            display: inline-block;
            transition: all 0.3s ease;
            border: 1px solid #bdc3c7;
            background: #ecf0f1;
        `;
    }
    
    // Add hover effects
    element.addEventListener('mouseenter', function() {
        if (type === 'nav') {
            this.style.backgroundColor = `${pageContent[buttonText].color}15`;
            this.style.transform = 'translateY(-2px)';
        } else {
            this.style.backgroundColor = '#3498db';
            this.style.color = 'white';
            this.style.borderColor = '#2980b9';
        }
    });
    
    element.addEventListener('mouseleave', function() {
        if (!this.classList.contains('active')) {
            if (type === 'nav') {
                this.style.backgroundColor = 'transparent';
                this.style.transform = 'translateY(0)';
            } else {
                this.style.backgroundColor = '#ecf0f1';
                this.style.color = '#2c3e50';
                this.style.borderColor = '#bdc3c7';
            }
        }
    });
    
    // Add click event
    element.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        handleButtonClick(buttonText, type, this);
    });
}

// Handle button clicks
function handleButtonClick(buttonText, type, element) {
    console.log(`${type} button clicked: ${buttonText}`);
    
    if (type === 'nav') {
        // Remove active class from all nav buttons
        document.querySelectorAll('[data-clickable="true"]').forEach(el => {
            if (['Overview', 'Weather', 'Agriculture', 'Fishing', 'Solar'].includes(el.textContent.trim())) {
                el.classList.remove('active');
                el.style.backgroundColor = 'transparent';
                el.style.borderColor = 'transparent';
                if (pageContent[el.textContent.trim()]) {
                    el.style.color = pageContent[el.textContent.trim()].color;
                }
            }
        });
        
        // Add active class to clicked button
        element.classList.add('active');
        element.style.backgroundColor = pageContent[buttonText].color;
        element.style.color = 'white';
        element.style.borderColor = '#2c3e50';
        
        // Update page title
        document.title = `${pageContent[buttonText].title} - Climate Solver`;
        
        // Update main heading if it exists
        const mainHeading = document.querySelector('h1');
        if (mainHeading) {
            const subtitle = document.querySelector('.subtitle') || document.createElement('p');
            subtitle.className = 'subtitle';
            subtitle.textContent = pageContent[buttonText].description;
            subtitle.style.color = pageContent[buttonText].color;
            subtitle.style.fontStyle = 'italic';
            subtitle.style.marginTop = '5px';
            
            if (!document.querySelector('.subtitle')) {
                mainHeading.insertAdjacentElement('afterend', subtitle);
            }
        }
        
        // Show notification
        showNotification(`Loading ${buttonText} section...`, pageContent[buttonText].color);
        
    } else if (type === 'time') {
        // Remove active class from all time buttons
        document.querySelectorAll('[data-clickable="true"]').forEach(el => {
            if (['Now', 'Today', 'This Week', 'This Month', 'This Year'].includes(el.textContent.trim())) {
                el.classList.remove('active-time');
                el.style.backgroundColor = '#ecf0f1';
                el.style.color = '#2c3e50';
                el.style.borderColor = '#bdc3c7';
            }
        });
        
        // Add active class to clicked button
        element.classList.add('active-time');
        element.style.backgroundColor = '#2c3e50';
        element.style.color = 'white';
        element.style.borderColor = '#1a252f';
        
        // Update time period display
        const locationSection = document.querySelector('h2');
        if (locationSection && locationSection.textContent.includes('Selected Location')) {
            const timeInfo = document.createElement('p');
            timeInfo.className = 'time-period-info';
            timeInfo.textContent = `Viewing: ${timePeriods[buttonText]}`;
            timeInfo.style.color = '#7f8c8d';
            timeInfo.style.fontStyle = 'italic';
            timeInfo.style.marginTop = '5px';
            
            // Remove previous time info if exists
            const prevTimeInfo = document.querySelector('.time-period-info');
            if (prevTimeInfo) prevTimeInfo.remove();
            
            locationSection.insertAdjacentElement('afterend', timeInfo);
        }
        
        // Show notification
        showNotification(`Time period set to: ${buttonText}`, '#2c3e50');
    }
}

// Show notification
function showNotification(message, color) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.click-notification');
    if (existingNotification) existingNotification.remove();
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = 'click-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${color};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notifications
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .active {
            box-shadow: 0 4px 8px rgba(0,0,0,0.2) !important;
        }
        
        .active-time {
            box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
        }
    `;
    document.head.appendChild(style);
}

// =============================================
// MAP FUNCTIONS (ORIGINAL CODE - UNCHANGED)
// =============================================

// Initialize map
function initMap() {
    // Default center coordinates
    const defaultCoords = [20, 0];
    
    // Create map
    map = L.map('map', {
        center: defaultCoords,
        zoom: 2,
        layers: [mapLayers.street],
        // Disable dragging on mobile for better single tap
        tap: false
    });
    
    // Update coordinates display on map move
    map.on('move', updateCoordinates);
    
    // Add single click event to select location
    map.on('click', function(e) {
        selectLocation(e.latlng);
    });
    
    // Add right-click context menu
    map.on('contextmenu', function(e) {
        e.originalEvent.preventDefault();
        showContextMenu(e.latlng, e.containerPoint);
    });
    
    // Update coordinates initially
    updateCoordinates();
    
    // Add instruction popup
    showMapInstructions();
}

// Select a single location
function selectLocation(coords, title = 'Selected Location') {
    if (!map) return;
    
    // Remove previous marker if exists
    if (currentMarker) {
        map.removeLayer(currentMarker);
    }
    
    // Create custom icon for selected location
    const customIcon = L.divIcon({
        className: 'selected-location-marker',
        html: `
            <div class="pulse-marker">
                <div class="marker-pulse"></div>
                <div class="marker-center"></div>
            </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
    
    // Add new marker
    currentMarker = L.marker(coords, { icon: customIcon })
        .addTo(map)
        .bindPopup(`
            <div class="location-popup">
                <h4>📍 ${title}</h4>
                <p>Latitude: <strong>${coords.lat.toFixed(4)}</strong></p>
                <p>Longitude: <strong>${coords.lng.toFixed(4)}</strong></p>
                <button class="popup-btn get-weather-btn" onclick="getWeatherAtCoords(${coords.lat}, ${coords.lng})">
                    Get Weather Data
                </button>
                <button class="popup-btn clear-btn" onclick="clearLocation()">
                    Clear Selection
                </button>
            </div>
        `);
    
    // Open popup automatically
    currentMarker.openPopup();
    
    // Center map on selected location (optional, smoother)
    map.flyTo(coords, 10, {
        duration: 1,
        easeLinearity: 0.25
    });
    
    // Update coordinates display
    updateCoordinates();
    
    // Update main location display
    updateLocationDisplay(coords, title);
    
    // Show success message
    showToast('Location selected!', 'success');
    
    // Trigger weather data fetch (if you want automatic)
    // getWeatherAtCoords(coords.lat, coords.lng);
    
    return currentMarker;
}

// Clear the selected location
function clearLocation() {
    if (currentMarker) {
        map.removeLayer(currentMarker);
        currentMarker = null;
        
        // Reset coordinates display
        const center = map.getCenter();
        document.getElementById('map-coords').textContent = `Lat: ${center.lat.toFixed(4)}, Lng: ${center.lng.toFixed(4)}`;
        
        // Reset main location display
        document.getElementById('current-location').textContent = 'Select a location on the map';
        document.getElementById('location-time').textContent = '';
        
        showToast('Location cleared', 'info');
    }
}

// Update coordinates display
function updateCoordinates() {
    if (!map) return;
    
    // If we have a marker, show its coordinates
    if (currentMarker) {
        const coords = currentMarker.getLatLng();
        const coordsText = `Lat: ${coords.lat.toFixed(4)}, Lng: ${coords.lng.toFixed(4)}`;
        document.getElementById('map-coords').textContent = coordsText;
    } else {
        // Otherwise show map center
        const center = map.getCenter();
        const coordsText = `Lat: ${center.lat.toFixed(4)}, Lng: ${center.lng.toFixed(4)}`;
        document.getElementById('map-coords').textContent = coordsText;
    }
}

// Update main location display
function updateLocationDisplay(coords, locationName = 'Selected Location') {
    const locationElement = document.getElementById('current-location');
    const timeElement = document.getElementById('location-time');
    
    locationElement.textContent = `${locationName} (${coords.lat.toFixed(2)}, ${coords.lng.toFixed(2)})`;
    timeElement.textContent = new Date().toLocaleString();
}

// Locate user (single location)
function locateUser() {
    if (!map) return;
    
    if (!navigator.geolocation) {
        showToast('Geolocation is not supported by your browser', 'error');
        return;
    }
    
    showToast('Getting your location...', 'info');
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const coords = [position.coords.latitude, position.coords.longitude];
            selectLocation(coords, 'Your Current Location');
            showToast('Location found!', 'success');
        },
        (error) => {
            console.error('Error getting location:', error);
            let errorMsg = 'Could not get your location';
            if (error.code === error.PERMISSION_DENIED) {
                errorMsg = 'Location permission denied. Please allow location access.';
            } else if (error.code === error.POSITION_UNAVAILABLE) {
                errorMsg = 'Location information unavailable.';
            } else if (error.code === error.TIMEOUT) {
                errorMsg = 'Location request timed out.';
            }
            showToast(errorMsg, 'error');
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// Show context menu for additional options
function showContextMenu(coords, point) {
    // Remove any existing context menu
    const existingMenu = document.querySelector('.context-menu');
    if (existingMenu) existingMenu.remove();
    
    // Create context menu
    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.style.cssText = `
        position: absolute;
        left: ${point.x}px;
        top: ${point.y}px;
        background: rgba(6, 78, 59, 0.95);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(52, 211, 153, 0.3);
        border-radius: var(--radius-md);
        padding: var(--space-sm);
        z-index: 1000;
        min-width: 180px;
        box-shadow: var(--shadow-lg);
    `;
    
    menu.innerHTML = `
        <div class="menu-item" onclick="selectLocation([${coords.lat}, ${coords.lng}], 'Selected Location')">
            <span class="menu-icon">📍</span> Select this location
        </div>
        <div class="menu-item" onclick="copyCoordinates(${coords.lat}, ${coords.lng})">
            <span class="menu-icon">📋</span> Copy coordinates
        </div>
        <div class="menu-item" onclick="shareLocation(${coords.lat}, ${coords.lng})">
            <span class="menu-icon">↗️</span> Share location
        </div>
        <hr style="border-color: rgba(255,255,255,0.1); margin: 8px 0;">
        <div class="menu-item" onclick="clearLocation()">
            <span class="menu-icon">🗑️</span> Clear selection
        </div>
    `;
    
    document.body.appendChild(menu);
    
    // Close menu when clicking elsewhere
    setTimeout(() => {
        const closeMenu = (e) => {
            if (!menu.contains(e.target)) {
                menu.remove();
                document.removeEventListener('click', closeMenu);
            }
        };
        document.addEventListener('click', closeMenu);
    }, 0);
}

// Copy coordinates to clipboard
function copyCoordinates(lat, lng) {
    const text = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    navigator.clipboard.writeText(text)
        .then(() => showToast('Coordinates copied to clipboard!', 'success'))
        .catch(err => {
            console.error('Failed to copy: ', err);
            showToast('Failed to copy coordinates', 'error');
        });
}

// Share location
function shareLocation(lat, lng) {
    if (navigator.share) {
        navigator.share({
            title: 'Location from Climate Solver',
            text: `Check out this location: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
            url: window.location.href
        });
    } else {
        copyCoordinates(lat, lng);
    }
}

// Show map instructions
function showMapInstructions() {
    if (!map) return;
    
    const instructions = L.popup()
        .setLatLng([20, 0])
        .setContent(`
            <div class="instructions-popup">
                <h4>🗺️ How to use the map</h4>
                <p><strong>Click anywhere</strong> to select a location</p>
                <p><strong>Right-click</strong> for more options</p>
                <p>Only <strong>one location</strong> can be selected at a time</p>
                <p>Click "My Location" to use your current position</p>
                <button onclick="this.parentElement.parentElement._close()" 
                        style="margin-top: 10px; padding: 5px 10px; background: var(--accent-green); border: none; border-radius: 4px; color: white; cursor: pointer;">
                    Got it!
                </button>
            </div>
        `)
        .openOn(map);
    
    // Auto-close after 10 seconds
    setTimeout(() => {
        if (instructions.isOpen()) instructions.close();
    }, 10000);
}

// Get weather at selected location
function getWeatherAtSelectedLocation() {
    if (!currentMarker) {
        showToast('Please select a location first!', 'warning');
        return;
    }
    
    const coords = currentMarker.getLatLng();
    getWeatherAtCoords(coords.lat, coords.lng);
}

// Other existing functions remain the same...
function changeMapLayer(layerType) {
    if (!map || !mapLayers[layerType]) return;
    
    map.eachLayer(layer => {
        if (layer instanceof L.TileLayer) {
            map.removeLayer(layer);
        }
    });
    
    mapLayers[layerType].addTo(map);
    currentLayer = layerType;
}

function toggleFullscreen() {
    const mapContainer = document.getElementById('map-container');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    
    if (!document.fullscreenElement) {
        if (mapContainer.requestFullscreen) {
            mapContainer.requestFullscreen();
        } else if (mapContainer.webkitRequestFullscreen) {
            mapContainer.webkitRequestFullscreen();
        }
        fullscreenBtn.innerHTML = '<span class="btn-icon">🗗</span> Exit Fullscreen';
        mapContainer.classList.add('map-fullscreen');
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
        fullscreenBtn.innerHTML = '<span class="btn-icon">⛶</span> Fullscreen';
        mapContainer.classList.remove('map-fullscreen');
    }
}

function handleFullscreenChange() {
    const mapContainer = document.getElementById('map-container');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    
    if (!document.fullscreenElement) {
        fullscreenBtn.innerHTML = '<span class="btn-icon">⛶</span> Fullscreen';
        mapContainer.classList.remove('map-fullscreen');
    }
}

// Toast function
function showToast(message, type = 'info') {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    showNotification(message, colors[type] || colors.info);
}

// Weather function placeholder
function getWeatherAtCoords(lat, lng) {
    console.log(`Getting weather for selected location: ${lat}, ${lng}`);
    showNotification(`Fetching weather data for location...`, '#3b82f6');
    // Your weather API implementation here
}

// =============================================
// MAIN INITIALIZATION
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log("Climate Solver initializing...");
    
    // Add notification styles
    addNotificationStyles();
    
    // Initialize map when page loads
    initMap();
    
    // Setup button navigation
    setupButtonNavigation();
    
    // Add event listeners for map controls
    document.getElementById('locate-btn').addEventListener('click', locateUser);
    document.getElementById('satellite-btn').addEventListener('click', () => changeMapLayer('satellite'));
    document.getElementById('terrain-btn').addEventListener('click', () => changeMapLayer('terrain'));
    document.getElementById('street-btn')?.addEventListener('click', () => changeMapLayer('street'));
    document.getElementById('fullscreen-btn').addEventListener('click', toggleFullscreen);
    document.getElementById('get-weather-btn').addEventListener('click', getWeatherAtSelectedLocation);
    
    // Update clear button
    const clearBtn = document.getElementById('clear-markers-btn');
    if (clearBtn) {
        clearBtn.textContent = 'Clear Selection';
        clearBtn.addEventListener('click', clearLocation);
    }
    
    // Fullscreen events
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    
    console.log("Climate Solver fully initialized!");
});

// Window load safety check
window.onload = function() {
    // Ensure navigation is set up
    if (!document.querySelector('[data-clickable="true"]')) {
        setTimeout(setupButtonNavigation, 1000);
    }
};
// =============================================
// SIMPLE BUTTON CLICK HANDLING
// =============================================

// Update the makeButtonsClickable function to call showOverviewPage
function makeButtonsClickable() {
    console.log("Making buttons clickable...");
    
    const allElements = document.body.getElementsByTagName('*');
    
    for (let element of allElements) {
        const text = element.textContent?.trim();
        
        if (text === 'Overview') {
            element.style.cursor = 'pointer';
            element.style.color = '#3498db';
            element.style.fontWeight = 'bold';
            element.style.padding = '5px 10px';
            element.style.margin = '0 3px';
            element.style.borderRadius = '4px';
            element.style.display = 'inline-block';
            
            element.onmouseover = function() {
                this.style.backgroundColor = '#f0f8ff';
            };
            
            element.onmouseout = function() {
                this.style.backgroundColor = 'transparent';
            };
            
            element.onclick = function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                // Call the overview page function
                showOverviewPage();
                
                // Highlight this button
                highlightActiveButton(this);
            };
        }
        
        // Add similar for other buttons (Weather, Agriculture, etc.)
        // with their own page functions
    }
}

function highlightActiveButton(button) {
    // Remove highlight from all buttons
    const allButtons = document.querySelectorAll('[data-is-button="true"]');
    allButtons.forEach(btn => {
        btn.style.border = 'none';
        btn.style.boxShadow = 'none';
    });
    
    // Highlight clicked button
    button.style.border = '2px solid #3498db';
    button.style.boxShadow = '0 0 10px rgba(52, 152, 219, 0.3)';
    button.setAttribute('data-is-button', 'true');
}

// Call this function after your map is initialized
document.addEventListener('DOMContentLoaded', function() {
    // Initialize your map first
    initMap();
    
    // Then make buttons clickable
    setTimeout(makeButtonsClickable, 500);
});
// =============================================
// WEATHER PAGE FUNCTIONALITY
// =============================================

function showWeatherPage() {
    console.log("Loading Weather page...");
    
    // 1. Update the main content area
    const mainContent = document.getElementById('page-content') || document.querySelector('main') || document.body;
    
    // 2. Create weather page content with blue/sky theme
    const weatherHTML = `
        <div class="weather-page">
            <!-- HERO SECTION WITH WEATHER THEME -->
            <div class="weather-hero">
                <div class="hero-content">
                    <h2>🌤️ Weather Forecast</h2>
                    <p class="hero-subtitle">Detailed weather analysis and predictions</p>
                    <div class="current-weather-large">
                        <div class="temp-display">
                            <span class="temp-big" id="weather-temp">--°C</span>
                            <span class="feels-like">Feels like: --°C</span>
                        </div>
                        <div class="conditions">
                            <span class="weather-icon-large" id="weather-icon">☀️</span>
                            <span class="weather-desc" id="weather-desc">Sunny</span>
                        </div>
                    </div>
                </div>
                <div class="weather-background">
                    <!-- Animated weather background -->
                    <div class="sun"></div>
                    <div class="cloud cloud-1"></div>
                    <div class="cloud cloud-2"></div>
                    <div class="cloud cloud-3"></div>
                </div>
            </div>
            
            <!-- GRAPHS SECTION -->
            <div class="graphs-section">
                <h3>📈 Weather Metrics</h3>
                
                <div class="graph-grid">
                    <!-- TEMPERATURE GRAPH -->
                    <div class="graph-card">
                        <div class="graph-header">
                            <h4>🌡️ Temperature (24h)</h4>
                            <div class="graph-controls">
                                <button class="graph-btn active" data-graph="temp-day">Day</button>
                                <button class="graph-btn" data-graph="temp-week">Week</button>
                                <button class="graph-btn" data-graph="temp-month">Month</button>
                            </div>
                        </div>
                        <div class="graph-container">
                            <canvas id="temperature-chart"></canvas>
                        </div>
                        <div class="graph-stats">
                            <div class="stat">
                                <span class="label">High:</span>
                                <span class="value" id="temp-high">--°C</span>
                            </div>
                            <div class="stat">
                                <span class="label">Low:</span>
                                <span class="value" id="temp-low">--°C</span>
                            </div>
                            <div class="stat">
                                <span class="label">Average:</span>
                                <span class="value" id="temp-avg">--°C</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- HUMIDITY GRAPH -->
                    <div class="graph-card">
                        <div class="graph-header">
                            <h4>💧 Humidity (24h)</h4>
                            <div class="graph-controls">
                                <button class="graph-btn active" data-graph="humidity-day">Day</button>
                                <button class="graph-btn" data-graph="humidity-week">Week</button>
                                <button class="graph-btn" data-graph="humidity-month">Month</button>
                            </div>
                        </div>
                        <div class="graph-container">
                            <canvas id="humidity-chart"></canvas>
                        </div>
                        <div class="graph-stats">
                            <div class="stat">
                                <span class="label">Current:</span>
                                <span class="value" id="humidity-now">--%</span>
                            </div>
                            <div class="stat">
                                <span class="label">Peak:</span>
                                <span class="value" id="humidity-peak">--%</span>
                            </div>
                            <div class="stat">
                                <span class="label">Trend:</span>
                                <span class="value" id="humidity-trend">Stable</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- RAINFALL GRAPH -->
                    <div class="graph-card">
                        <div class="graph-header">
                            <h4>🌧️ Rainfall (7 days)</h4>
                            <div class="graph-controls">
                                <button class="graph-btn active" data-graph="rain-week">Week</button>
                                <button class="graph-btn" data-graph="rain-month">Month</button>
                                <button class="graph-btn" data-graph="rain-year">Year</span>
                            </div>
                        </div>
                        <div class="graph-container">
                            <canvas id="rainfall-chart"></canvas>
                        </div>
                        <div class="graph-stats">
                            <div class="stat">
                                <span class="label">Today:</span>
                                <span class="value" id="rain-today">-- mm</span>
                            </div>
                            <div class="stat">
                                <span class="label">This Week:</span>
                                <span class="value" id="rain-week">-- mm</span>
                            </div>
                            <div class="stat">
                                <span class="label">Monthly Avg:</span>
                                <span class="value" id="rain-month-avg">-- mm</span>
                            </div>
                        </div>
                    </div>
                    
                    <!-- WIND GRAPH -->
                    <div class="graph-card">
                        <div class="graph-header">
                            <h4>🌬️ Wind Speed & Direction</h4>
                            <div class="graph-controls">
                                <button class="graph-btn active" data-graph="wind-day">Day</button>
                                <button class="graph-btn" data-graph="wind-week">Week</button>
                            </div>
                        </div>
                        <div class="graph-container">
                            <canvas id="wind-chart"></canvas>
                        </div>
                        <div class="graph-stats">
                            <div class="stat">
                                <span class="label">Current:</span>
                                <span class="value" id="wind-now">-- km/h</span>
                            </div>
                            <div class="stat">
                                <span class="label">Gusts:</span>
                                <span class="value" id="wind-gust">-- km/h</span>
                            </div>
                            <div class="stat">
                                <span class="label">Direction:</span>
                                <span class="value" id="wind-dir">--° (NW)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- HOURLY FORECAST -->
            <div class="hourly-forecast">
                <h3>🕒 Hourly Forecast</h3>
                <div class="hourly-scroll" id="hourly-container">
                    <!-- Will be populated by JavaScript -->
                </div>
            </div>
            
            <!-- DETAILED FORECAST -->
            <div class="detailed-forecast">
                <div class="forecast-card detailed">
                    <h3>📅 10-Day Forecast</h3>
                    <div class="forecast-table" id="forecast-table">
                        <!-- Will be populated by JavaScript -->
                    </div>
                </div>
                
                <div class="forecast-card extras">
                    <h3>📊 Additional Metrics</h3>
                    <div class="metrics-grid">
                        <div class="metric">
                            <span class="metric-icon">🌅</span>
                            <div class="metric-info">
                                <span class="metric-label">Sunrise</span>
                                <span class="metric-value" id="sunrise-time">6:45 AM</span>
                            </div>
                        </div>
                        <div class="metric">
                            <span class="metric-icon">🌇</span>
                            <div class="metric-info">
                                <span class="metric-label">Sunset</span>
                                <span class="metric-value" id="sunset-time">6:30 PM</span>
                            </div>
                        </div>
                        <div class="metric">
                            <span class="metric-icon">👁️</span>
                            <div class="metric-info">
                                <span class="metric-label">Visibility</span>
                                <span class="metric-value" id="visibility">10 km</span>
                            </div>
                        </div>
                        <div class="metric">
                            <span class="metric-icon">☁️</span>
                            <div class="metric-info">
                                <span class="metric-label">Cloud Cover</span>
                                <span class="metric-value" id="cloud-cover">30%</span>
                            </div>
                        </div>
                        <div class="metric">
                            <span class="metric-icon">🔄</span>
                            <div class="metric-info">
                                <span class="metric-label">Pressure</span>
                                <span class="metric-value" id="pressure">1013 hPa</span>
                            </div>
                        </div>
                        <div class="metric">
                            <span class="metric-icon">🔥</span>
                            <div class="metric-info">
                                <span class="metric-label">UV Index</span>
                                <span class="metric-value" id="uv-index">6 (High)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- LOCATION INFO -->
            <div class="weather-location">
                <div class="location-card">
                    <h4>📍 Selected Location</h4>
                    <p><strong>Coordinates:</strong> <span id="weather-coords">--, --</span></p>
                    <p><strong>Last Updated:</strong> <span id="weather-updated">--</span></p>
                    <p><strong>Data Source:</strong> OpenWeatherMap API</p>
                </div>
                <button class="refresh-btn" onclick="refreshWeatherData()">
                    🔄 Refresh Weather Data
                </button>
            </div>
        </div>
    `;
    
    // 3. Update the page content
    if (document.getElementById('page-content')) {
        document.getElementById('page-content').innerHTML = weatherHTML;
    } else {
        const container = document.createElement('div');
        container.id = 'page-content';
        container.innerHTML = weatherHTML;
        
        const mapElement = document.getElementById('map') || document.querySelector('.map-container');
        if (mapElement) {
            mapElement.parentNode.insertBefore(container, mapElement);
        } else {
            document.body.appendChild(container);
        }
    }
    
    // 4. Load weather data
    loadWeatherData();
    
    // 5. Initialize charts
    initializeWeatherCharts();
    
    // 6. Add weather page styles
    addWeatherPageStyles();
    
    // 7. Populate with location data if available
    if (currentMarker) {
        const coords = currentMarker.getLatLng();
        document.getElementById('weather-coords').textContent = 
            `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`;
    }
    
    document.getElementById('weather-updated').textContent = new Date().toLocaleString();
    
    console.log("Weather page loaded!");
}

// =============================================
// WEATHER DATA FUNCTIONS
// =============================================

function loadWeatherData() {
    // This would fetch from your weather API
    console.log("Loading weather data...");
    
    // For now, generate sample data
    generateSampleWeatherData();
    
    // Populate hourly forecast
    populateHourlyForecast();
    
    // Populate 10-day forecast
    populateForecastTable();
}

function generateSampleWeatherData() {
    // Sample data for demonstration
    const sampleData = {
        temperature: {
            current: 24,
            feelsLike: 26,
            high: 28,
            low: 18,
            average: 23
        },
        humidity: {
            current: 65,
            peak: 85,
            trend: "Decreasing"
        },
        rainfall: {
            today: 0,
            thisWeek: 12,
            monthlyAvg: 45
        },
        wind: {
            current: 12,
            gusts: 20,
            direction: "NW (315°)"
        }
    };
    
    // Update display with sample data
    document.getElementById('weather-temp').textContent = `${sampleData.temperature.current}°C`;
    document.getElementById('temp-high').textContent = `${sampleData.temperature.high}°C`;
    document.getElementById('temp-low').textContent = `${sampleData.temperature.low}°C`;
    document.getElementById('temp-avg').textContent = `${sampleData.temperature.average}°C`;
    
    document.getElementById('humidity-now').textContent = `${sampleData.humidity.current}%`;
    document.getElementById('humidity-peak').textContent = `${sampleData.humidity.peak}%`;
    document.getElementById('humidity-trend').textContent = sampleData.humidity.trend;
    
    document.getElementById('rain-today').textContent = `${sampleData.rainfall.today} mm`;
    document.getElementById('rain-week').textContent = `${sampleData.rainfall.thisWeek} mm`;
    document.getElementById('rain-month-avg').textContent = `${sampleData.rainfall.monthlyAvg} mm`;
    
    document.getElementById('wind-now').textContent = `${sampleData.wind.current} km/h`;
    document.getElementById('wind-gust').textContent = `${sampleData.wind.gusts} km/h`;
    document.getElementById('wind-dir').textContent = sampleData.wind.direction;
}

function populateHourlyForecast() {
    const hours = ['Now', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM', '7PM', '8PM', '9PM', '10PM'];
    const temps = [24, 25, 26, 27, 26, 24, 22, 20, 19, 18, 17];
    const icons = ['☀️', '☀️', '⛅', '⛅', '🌤️', '🌤️', '🌙', '🌙', '🌙', '🌙', '🌙'];
    
    const container = document.getElementById('hourly-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    hours.forEach((hour, index) => {
        const hourDiv = document.createElement('div');
        hourDiv.className = 'hour-item';
        hourDiv.innerHTML = `
            <div class="hour-time">${hour}</div>
            <div class="hour-icon">${icons[index]}</div>
            <div class="hour-temp">${temps[index]}°C</div>
        `;
        container.appendChild(hourDiv);
    });
}

function populateForecastTable() {
    const days = ['Today', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'];
    const highs = [28, 27, 26, 25, 26, 27, 28, 26, 25, 24];
    const lows = [18, 17, 16, 15, 16, 17, 18, 17, 16, 15];
    const icons = ['☀️', '⛅', '🌧️', '🌦️', '☀️', '⛅', '🌧️', '🌦️', '☀️', '⛅'];
    
    const container = document.getElementById('forecast-table');
    if (!container) return;
    
    container.innerHTML = '';
    
    days.forEach((day, index) => {
        const row = document.createElement('div');
        row.className = 'forecast-row';
        row.innerHTML = `
            <div class="forecast-day-name">${day}</div>
            <div class="forecast-icon">${icons[index]}</div>
            <div class="forecast-high">${highs[index]}°</div>
            <div class="forecast-low">${lows[index]}°</div>
            <div class="forecast-precip">${index % 3 === 0 ? '30%' : '10%'}</div>
        `;
        container.appendChild(row);
    });
}

// =============================================
// CHART FUNCTIONS
// =============================================

function initializeWeatherCharts() {
    // Initialize temperature chart
    createTemperatureChart();
    
    // Initialize humidity chart
    createHumidityChart();
    
    // Initialize rainfall chart
    createRainfallChart();
    
    // Initialize wind chart
    createWindChart();
}

function createTemperatureChart() {
    const ctx = document.getElementById('temperature-chart');
    if (!ctx) return;
    
    // Sample data for 24 hours
    const hours = Array.from({length: 24}, (_, i) => `${i}:00`);
    const temperatures = Array.from({length: 24}, (_, i) => {
        // Create a realistic temperature curve
        return 15 + 10 * Math.sin((i - 6) * Math.PI / 12) + (Math.random() * 3 - 1.5);
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: hours,
            datasets: [{
                label: 'Temperature (°C)',
                data: temperatures,
                borderColor: '#e74c3c',
                backgroundColor: 'rgba(231, 76, 60, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: '°C'
                    }
                }
            }
        }
    });
}

function createHumidityChart() {
    const ctx = document.getElementById('humidity-chart');
    if (!ctx) return;
    
    const hours = Array.from({length: 24}, (_, i) => `${i}:00`);
    const humidity = Array.from({length: 24}, (_, i) => {
        return 40 + 30 * Math.sin((i - 6) * Math.PI / 12) + (Math.random() * 10 - 5);
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: hours,
            datasets: [{
                label: 'Humidity (%)',
                data: humidity,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 30,
                    max: 100,
                    title: {
                        display: true,
                        text: '%'
                    }
                }
            }
        }
    });
}

function createRainfallChart() {
    const ctx = document.getElementById('rainfall-chart');
    if (!ctx) return;
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const rainfall = [0, 5, 12, 3, 0, 8, 2];
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: days,
            datasets: [{
                label: 'Rainfall (mm)',
                data: rainfall,
                backgroundColor: '#2980b9',
                borderColor: '#1c5a7a',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'mm'
                    }
                }
            }
        }
    });
}

function createWindChart() {
    const ctx = document.getElementById('wind-chart');
    if (!ctx) return;
    
    const hours = Array.from({length: 24}, (_, i) => `${i}:00`);
    const windSpeed = Array.from({length: 24}, (_, i) => {
        return 5 + 10 * Math.sin(i * Math.PI / 12) + (Math.random() * 3 - 1.5);
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: hours,
            datasets: [{
                label: 'Wind Speed (km/h)',
                data: windSpeed,
                borderColor: '#27ae60',
                backgroundColor: 'rgba(39, 174, 96, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'km/h'
                    }
                }
            }
        }
    });
}

// =============================================
// STYLES FOR WEATHER PAGE
// =============================================

function addWeatherPageStyles() {
    const styleId = 'weather-page-styles';
    if (document.getElementById(styleId)) return;
    
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
        /* WEATHER PAGE STYLES */
        .weather-page {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        /* HERO SECTION WITH SKY BACKGROUND */
        .weather-hero {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            padding: 40px 20px;
            border-radius: 15px;
            margin-bottom: 30px;
            position: relative;
            overflow: hidden;
            min-height: 250px;
        }
        
        .hero-content {
            position: relative;
            z-index: 2;
            text-align: center;
        }
        
        .hero-subtitle {
            opacity: 0.9;
            font-size: 1.2em;
            margin-bottom: 30px;
        }
        
        .current-weather-large {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 40px;
            flex-wrap: wrap;
        }
        
        .temp-display {
            text-align: center;
        }
        
        .temp-big {
            font-size: 64px;
            font-weight: bold;
            display: block;
            line-height: 1;
        }
        
        .feels-like {
            font-size: 16px;
            opacity: 0.8;
        }
        
        .conditions {
            text-align: center;
        }
        
        .weather-icon-large {
            font-size: 60px;
            display: block;
        }
        
        .weather-desc {
            font-size: 20px;
        }
        
        /* ANIMATED WEATHER BACKGROUND */
        .weather-background {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 1;
        }
        
        .sun {
            position: absolute;
            top: 20px;
            right: 20px;
            width: 80px;
            height: 80px;
            background: radial-gradient(circle, #ffdd00, #ffaa00);
            border-radius: 50%;
            box-shadow: 0 0 60px rgba(255, 221, 0, 0.8);
            animation: sunPulse 4s infinite alternate;
        }
        
        @keyframes sunPulse {
            0% { box-shadow: 0 0 60px rgba(255, 221, 0, 0.8); }
            100% { box-shadow: 0 0 80px rgba(255, 221, 0, 1); }
        }
        
        .cloud {
            position: absolute;
            background: rgba(255, 255, 255, 0.9);
            border-radius: 50px;
            animation: cloudMove 20s linear infinite;
        }
        
        .cloud-1 {
            width: 100px;
            height: 40px;
            top: 40px;
            left: -100px;
            animation-delay: 0s;
        }
        
        .cloud-2 {
            width: 150px;
            height: 50px;
            top: 80px;
            left: -150px;
            animation-delay: 5s;
        }
        
        .cloud-3 {
            width: 120px;
            height: 45px;
            top: 120px;
            left: -120px;
            animation-delay: 10s;
        }
        
        @keyframes cloudMove {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(100vw + 200px)); }
        }
        
        /* GRAPHS SECTION */
        .graphs-section {
            background: white;
            border-radius: 15px;
            padding: 30px;
            margin-bottom: 30px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        
        .graph-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 30px;
            margin-top: 20px;
        }
        
        @media (max-width: 768px) {
            .graph-grid {
                grid-template-columns: 1fr;
            }
        }
        
        .graph-card {
            background: #f8f9fa;
            border-radius: 10px;
            padding: 20px;
            border: 1px solid #e9ecef;
        }
        
        .graph-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .graph-controls {
            display: flex;
            gap: 10px;
        }
        
        .graph-btn {
            padding: 5px 15px;
            border: 1px solid #3498db;
            background: transparent;
            color: #3498db;
            border-radius: 20px;
            cursor: pointer;
            font-size: 12px;
            transition: all 0.3s;
        }
        
        .graph-btn.active {
            background: #3498db;
            color: white;
        }
        
        .graph-container {
            height: 250px;
            position: relative;
        }
        
        .graph-stats {
            display: flex;
            justify-content: space-between;
            margin-top: 15px;
            padding-top: 15px;
            border-top: 1px solid #e9ecef;
        }
        
        .stat {
            text-align: center;
        }
        
        .label {
            display: block;
            font-size: 12px;
            color: #6c757d;
            margin-bottom: 5px;
        }
        
        .value {
            display: block;
            font-weight: bold;
            color: #2c3e50;
        }
        
        /* HOURLY FORECAST */
        .hourly-forecast {
            background: white;
            border-radius: 15px;
            padding: 30px;
            margin-bottom: 30px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        
        .hourly-scroll {
            display: flex;
            gap: 20px;
            overflow-x: auto;
            padding: 20px 0;
            margin-top: 15px;
        }
        
        .hour-item {
            min-width: 100px;
            text-align: center;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
            border: 1px solid #e9ecef;
        }
        
        .hour-time {
            font-weight: bold;
            margin-bottom: 10px;
            color: #2c3e50;
        }
        
        .hour-icon {
            font-size: 30px;
            margin: 10px 0;
        }
        
        .hour-temp {
            font-size: 18px;
            font-weight: bold;
            color: #e74c3c;
        }
        
        /* DETAILED FORECAST */
        .detailed-forecast {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 30px;
            margin-bottom: 30px;
        }
        
        @media (max-width: 768px) {
            .detailed-forecast {
                grid-template-columns: 1fr;
            }
        }
        
        .forecast-card {
            background: white;
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        
        .forecast-table {
            margin-top: 15px;
        }
        
        .forecast-row {
            display: grid;
            grid-template-columns: 1fr 50px 60px 60px 60px;
            align-items: center;
            padding: 12px 0;
            border-bottom: 1px solid #f1f1f1;
        }
        
        .forecast-row:last-child {
            border-bottom: none;
        }
        
        .forecast-day-name {
            font-weight: 600;
        }
        
        .forecast-high {
            color: #e74c3c;
            font-weight: bold;
        }
        
        .forecast-low {
            color: #3498db;
            font-weight: bold;
        }
        
        .forecast-precip {
            text-align: center;
            background: #e3f2fd;
            padding: 3px 8px;
            border-radius: 10px;
            font-size: 12px;
        }
        
        /* METRICS GRID */
        .metrics-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-top: 15px;
        }
        
        .metric {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        
        .metric-icon {
            font-size: 24px;
        }
        
        .metric-label {
            display: block;
            font-size: 12px;
            color: #6c757d;
        }
        
        .metric-value {
            display: block;
            font-weight: bold;
            color: #2c3e50;
        }
        
        /* LOCATION INFO */
        .weather-location {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: white;
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        
        @media (max-width: 768px) {
            .weather-location {
                flex-direction: column;
                gap: 20px;
                text-align: center;
            }
        }
        
        .location-card {
            flex: 1;
        }
        
        .refresh-btn {
            padding: 12px 30px;
            background: #27ae60;
            color: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
            font-size: 16px;
            transition: background 0.3s;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .refresh-btn:hover {
            background: #219653;
        }
        
        /* SCROLLBAR STYLING */
        .hourly-scroll::-webkit-scrollbar {
            height: 8px;
        }
        
        .hourly-scroll::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
        }
        
        .hourly-scroll::-webkit-scrollbar-thumb {
            background: #3498db;
            border-radius: 4px;
        }
    `;
    
    document.head.appendChild(style);
}

// =============================================
// HELPER FUNCTIONS
// =============================================

function refreshWeatherData() {
    showNotification("Refreshing weather data...", "#3498db");
    // Here you would call your weather API
    setTimeout(() => {
        showNotification("Weather data updated!", "#27ae60");
    }, 1500);
}

// =============================================
// UPDATE BUTTON CLICK HANDLER
// =============================================

// Update your makeButtonsClickable function to include Weather button
function makeButtonsClickable() {
    console.log("Making buttons clickable...");
    
    const allElements = document.body.getElementsByTagName('*');
    
    for (let element of allElements) {
        const text = element.textContent?.trim();
        
        if (text === 'Weather') {
            element.style.cursor = 'pointer';
            element.style.color = '#3498db';
            element.style.fontWeight = 'bold';
            element.style.padding = '5px 10px';
            element.style.margin = '0 3px';
            element.style.borderRadius = '4px';
            element.style.display = 'inline-block';
            
            element.onmouseover = function() {
                this.style.backgroundColor = '#f0f8ff';
            };
            
            element.onmouseout = function() {
                this.style.backgroundColor = 'transparent';
            };
            
            element.onclick = function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                // Call the weather page function
                showWeatherPage();
                
                // Highlight this button
                highlightActiveButton(this);
            };
        }
        
        // Add Overview button too
        if (text === 'Overview') {
            element.onclick = function(e) {
                e.preventDefault();
                e.stopPropagation();
                showOverviewPage();
                highlightActiveButton(this);
            };
        }
    }
}

// You'll need to add Chart.js to your HTML for the graphs
// Add this to your HTML head:
// <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
// =============================================
// SIMPLE BUTTON CLICK SOLUTION
// =============================================

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    // After map initializes, make buttons clickable
    setTimeout(makeButtonsWork, 1000);
});

function makeButtonsWork() {
    console.log("Looking for buttons to make clickable...");
    
    // Function to show simple weather page
    function showSimpleWeather() {
        alert("WEATHER button clicked! This would open the Weather page.");
        
        // Create a simple weather display
        const weatherHTML = `
            <div style="
                background: linear-gradient(135deg, #1e3c72, #2a5298);
                color: white;
                padding: 20px;
                border-radius: 10px;
                margin: 20px 0;
            ">
                <h2>🌤️ Weather Page</h2>
                <p>Temperature: 24°C | Humidity: 65% | Wind: 12 km/h</p>
                <button onclick="this.parentElement.remove()">Close</button>
            </div>
        `;
        
        // Insert after the buttons
        const buttonsSection = document.querySelector('body');
        if (buttonsSection) {
            const div = document.createElement('div');
            div.innerHTML = weatherHTML;
            buttonsSection.appendChild(div);
        }
    }
    
    // Function to show simple overview
    function showSimpleOverview() {
        alert("OVERVIEW button clicked!");
        
        const overviewHTML = `
            <div style="
                background: linear-gradient(135deg, #3498db, #2980b9);
                color: white;
                padding: 20px;
                border-radius: 10px;
                margin: 20px 0;
            ">
                <h2>🌍 Overview Page</h2>
                <p>Climate overview dashboard loaded.</p>
                <button onclick="this.parentElement.remove()">Close</button>
            </div>
        `;
        
        const buttonsSection = document.querySelector('body');
        if (buttonsSection) {
            const div = document.createElement('div');
            div.innerHTML = overviewHTML;
            buttonsSection.appendChild(div);
        }
    }
    
    // Find ALL text on the page
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );
    
    let node;
    while (node = walker.nextNode()) {
        const text = node.textContent.trim();
        const parent = node.parentElement;
        
        // Check for Overview button
        if (text === 'Overview' && parent) {
            console.log("Found Overview button");
            
            // Wrap in a clickable span
            const span = document.createElement('span');
            span.textContent = text;
            span.style.cssText = `
                cursor: pointer;
                color: #3498db;
                font-weight: bold;
                padding: 8px 15px;
                margin: 0 5px;
                border-radius: 5px;
                display: inline-block;
                transition: all 0.3s ease;
            `;
            
            span.onmouseover = () => {
                span.style.backgroundColor = '#e3f2fd';
                span.style.transform = 'translateY(-2px)';
            };
            
            span.onmouseout = () => {
                span.style.backgroundColor = 'transparent';
                span.style.transform = 'translateY(0)';
            };
            
            span.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                showSimpleOverview();
                
                // Add active state
                document.querySelectorAll('[data-button]').forEach(b => {
                    b.style.border = 'none';
                });
                span.style.border = '2px solid #3498db';
                span.style.boxShadow = '0 0 10px rgba(52, 152, 219, 0.5)';
                span.setAttribute('data-button', 'true');
            };
            
            // Replace text node with span
            parent.replaceChild(span, node);
        }
        
        // Check for Weather button
        if (text === 'Weather' && parent) {
            console.log("Found Weather button");
            
            const span = document.createElement('span');
            span.textContent = text;
            span.style.cssText = `
                cursor: pointer;
                color: #e74c3c;
                font-weight: bold;
                padding: 8px 15px;
                margin: 0 5px;
                border-radius: 5px;
                display: inline-block;
                transition: all 0.3s ease;
            `;
            
            span.onmouseover = () => {
                span.style.backgroundColor = '#ffeaea';
                span.style.transform = 'translateY(-2px)';
            };
            
            span.onmouseout = () => {
                span.style.backgroundColor = 'transparent';
                span.style.transform = 'translateY(0)';
            };
            
            span.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                showSimpleWeather();
                
                // Add active state
                document.querySelectorAll('[data-button]').forEach(b => {
                    b.style.border = 'none';
                });
                span.style.border = '2px solid #e74c3c';
                span.style.boxShadow = '0 0 10px rgba(231, 76, 60, 0.5)';
                span.setAttribute('data-button', 'true');
            };
            
            parent.replaceChild(span, node);
        }
        
        // Add more buttons as needed...
        if (text === 'Agriculture' && parent) {
            parent.style.cursor = 'pointer';
            parent.style.color = '#27ae60';
            parent.style.fontWeight = 'bold';
            parent.onclick = () => alert('Agriculture page would open');
        }
        
        if (text === 'Fishing' && parent) {
            parent.style.cursor = 'pointer';
            parent.style.color = '#2980b9';
            parent.style.fontWeight = 'bold';
            parent.onclick = () => alert('Fishing page would open');
        }
        
        if (text === 'Solar' && parent) {
            parent.style.cursor = 'pointer';
            parent.style.color = '#f39c12';
            parent.style.fontWeight = 'bold';
            parent.onclick = () => alert('Solar page would open');
        }
    }
    
    console.log("Buttons should now be clickable!");
}
// Add this to your existing JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Wait for page to load
    setTimeout(function() {
        // Make Weather button open new page
        const weatherBtn = document.querySelector('.mode-btn[data-mode="weather"]');
        if (weatherBtn) {
            weatherBtn.onclick = function() {
                window.location.href = 'weather.html';
            };
            console.log("Weather button now opens weather.html");
        }
        
        // Make other buttons do something
        const overviewBtn = document.querySelector('.mode-btn[data-mode="overview"]');
        if (overviewBtn) {
            overviewBtn.onclick = function() {
                alert("Overview - staying on current page");
            };
        }
    }, 1000);
});
// ===== AGRICULTURE BUTTON CONNECTION =====
document.addEventListener('DOMContentLoaded', function() {
    // ... existing code ...
    
    // Connect Agriculture button
    const agriButton = document.querySelector('.mode-btn[data-mode="agriculture"]');
    if (agriButton) {
        agriButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Save current location to localStorage for agriculture page
            if (currentMarker) {
                const coords = currentMarker.getLatLng();
                localStorage.setItem('climateLocation', JSON.stringify({
                    lat: coords.lat,
                    lng: coords.lng,
                    name: document.getElementById('current-location').textContent
                }));
            }
            
            // Open agriculture page
            window.open('agriculture.html', '_blank');
        });
    }
});
// Connect Solar button
const solarBtn = document.querySelector('.mode-btn[data-mode="solar"]');
if (solarBtn) {
    solarBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Save current location for solar page
        if (currentMarker) {
            const coords = currentMarker.getLatLng();
            localStorage.setItem('climateLocation', JSON.stringify({
                lat: coords.lat,
                lng: coords.lng,
                name: document.getElementById('current-location').textContent
            }));
        }
        
        // Open solar page
        window.open('solar.html', '_blank');
        
        // Show notification
        if (typeof showToast === 'function') {
            showToast("Opening Solar Dashboard...", "info");
        }
    });
}
