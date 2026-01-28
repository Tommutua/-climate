// activate-buttons.js - PROPER page switching
console.log("Activating page navigation...");

// Store all page contents
const pages = {
    overview: null,
    weather: null,
    agriculture: null,
    fishing: null,
    solar: null
};

// Current active page
let currentPage = 'overview';

// Wait for page to fully load
window.addEventListener('load', function() {
    console.log("Page loaded, setting up navigation...");
    setTimeout(initPageNavigation, 500);
});

function initPageNavigation() {
    console.log("Initializing page navigation...");
    
    // 1. Create page containers
    createPageContainers();
    
    // 2. Activate mode buttons
    activateModeButtons();
    
    // 3. Load initial page (Overview)
    loadPage('overview');
    
    console.log("Page navigation ready!");
}

function createPageContainers() {
    console.log("Creating page containers...");
    
    // Find where to insert pages (after dashboard mode selector)
    const dashboardMode = document.querySelector('.dashboard-mode');
    if (!dashboardMode) {
        console.error("Could not find dashboard mode selector!");
        return;
    }
    
    // Create main pages container
    let pagesContainer = document.getElementById('pages-container');
    if (!pagesContainer) {
        pagesContainer = document.createElement('div');
        pagesContainer.id = 'pages-container';
        pagesContainer.style.cssText = `
            position: relative;
            min-height: 500px;
            margin-top: 20px;
        `;
        
        // Insert after dashboard mode
        dashboardMode.parentNode.insertBefore(pagesContainer, dashboardMode.nextSibling);
    }
    
    // Create individual page divs
    Object.keys(pages).forEach(pageId => {
        const pageDiv = document.createElement('div');
        pageDiv.id = `${pageId}-page`;
        pageDiv.className = 'page';
        pageDiv.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.5s ease, visibility 0.5s;
            pointer-events: none;
        `;
        
        // Set content based on page
        pageDiv.innerHTML = getPageContent(pageId);
        
        pagesContainer.appendChild(pageDiv);
        pages[pageId] = pageDiv;
    });
}

function activateModeButtons() {
    console.log("Activating mode buttons...");
    
    const modeButtons = document.querySelectorAll('.mode-btn');
    console.log(`Found ${modeButtons.length} mode buttons`);
    
    modeButtons.forEach(button => {
        // Remove any existing listeners
        button.removeEventListener('click', handleModeClick);
        
        // Add click listener
        button.addEventListener('click', handleModeClick);
        
        // Ensure clickable
        button.style.cursor = 'pointer';
        
        console.log(`Activated: ${button.dataset.mode}`);
    });
}

function handleModeClick(event) {
    const button = event.currentTarget;
    const mode = button.dataset.mode;
    
    console.log(`Switching to: ${mode}`);
    
    // Update active button
    updateActiveButton(button);
    
    // Switch to the selected page
    switchPage(mode);
    
    // Show notification
    showPageNotification(mode);
}

function updateActiveButton(clickedButton) {
    // Remove active class from all
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Add to clicked button
    clickedButton.classList.add('active');
}

function switchPage(pageId) {
    console.log(`Switching to ${pageId} page...`);
    
    // Hide current page
    if (pages[currentPage]) {
        pages[currentPage].style.opacity = '0';
        pages[currentPage].style.visibility = 'hidden';
        pages[currentPage].style.pointerEvents = 'none';
    }
    
    // Show new page
    if (pages[pageId]) {
        pages[pageId].style.opacity = '1';
        pages[pageId].style.visibility = 'visible';
        pages[pageId].style.pointerEvents = 'auto';
        currentPage = pageId;
    } else {
        console.error(`Page ${pageId} not found!`);
    }
}

function getPageContent(pageId) {
    switch(pageId) {
        case 'weather':
            return `
                <!-- WEATHER PAGE -->
                <div class="weather-page" style="
                    background: linear-gradient(135deg, #1e3c72, #2a5298);
                    color: white;
                    border-radius: 20px;
                    padding: 40px;
                    min-height: 500px;
                    position: relative;
                    overflow: hidden;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                ">
                    <!-- Animated Background Elements -->
                    <div class="weather-bg-sun" style="
                        position: absolute;
                        top: 30px;
                        right: 30px;
                        width: 80px;
                        height: 80px;
                        background: radial-gradient(circle, #ffdd00, #ffaa00);
                        border-radius: 50%;
                        box-shadow: 0 0 60px rgba(255, 221, 0, 0.8);
                        animation: sunPulse 3s infinite alternate;
                    "></div>
                    
                    <div class="cloud cloud-1" style="
                        position: absolute;
                        top: 60px;
                        left: 10%;
                        width: 100px;
                        height: 40px;
                        background: rgba(255,255,255,0.9);
                        border-radius: 50px;
                        animation: cloudMove 20s linear infinite;
                    "></div>
                    
                    <div class="cloud cloud-2" style="
                        position: absolute;
                        top: 100px;
                        left: 30%;
                        width: 120px;
                        height: 45px;
                        background: rgba(255,255,255,0.8);
                        border-radius: 50px;
                        animation: cloudMove 25s linear infinite;
                        animation-delay: 5s;
                    "></div>
                    
                    <!-- Page Header -->
                    <div class="weather-header" style="position: relative; z-index: 2;">
                        <h2 style="margin-top: 0; font-size: 36px;">
                            <i class="fas fa-cloud-sun"></i> Weather Forecast
                        </h2>
                        <p style="font-size: 18px; opacity: 0.9;">
                            Detailed weather analysis with interactive graphs
                        </p>
                    </div>
                    
                    <!-- Current Weather -->
                    <div class="current-weather" style="
                        background: rgba(255,255,255,0.15);
                        backdrop-filter: blur(10px);
                        border-radius: 15px;
                        padding: 30px;
                        margin: 30px 0;
                        position: relative;
                        z-index: 2;
                    ">
                        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;">
                            <div style="text-align: center;">
                                <div style="font-size: 72px; font-weight: bold;">24°C</div>
                                <div style="opacity: 0.8; margin-top: 10px;">Current Temperature</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 80px;">🌤️</div>
                                <div style="font-size: 24px; margin-top: 10px;">Partly Cloudy</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="font-size: 24px; margin-bottom: 10px;">Feels like: <strong>26°C</strong></div>
                                <div style="font-size: 24px;">Humidity: <strong>65%</strong></div>
                                <div style="font-size: 24px;">Wind: <strong>12 km/h NW</strong></div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Weather Graphs Section -->
                    <div class="weather-graphs" style="position: relative; z-index: 2;">
                        <h3 style="margin-bottom: 20px;">
                            <i class="fas fa-chart-line"></i> Weather Metrics
                        </h3>
                        
                        <div style="
                            display: grid;
                            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                            gap: 25px;
                            margin-top: 20px;
                        ">
                            <!-- Temperature Graph -->
                            <div style="
                                background: rgba(255,255,255,0.1);
                                backdrop-filter: blur(10px);
                                border-radius: 15px;
                                padding: 25px;
                            ">
                                <h4 style="margin-top: 0;">
                                    <i class="fas fa-thermometer-half"></i> Temperature (24h)
                                </h4>
                                <div class="graph-placeholder" style="
                                    height: 200px;
                                    background: linear-gradient(to right, 
                                        rgba(231, 76, 60, 0.3), 
                                        rgba(231, 76, 60, 0.1));
                                    border-radius: 10px;
                                    margin: 15px 0;
                                    position: relative;
                                ">
                                    <div style="
                                        position: absolute;
                                        top: 50%;
                                        left: 50%;
                                        transform: translate(-50%, -50%);
                                        color: white;
                                        font-size: 18px;
                                        opacity: 0.7;
                                    ">
                                        Temperature Graph
                                    </div>
                                </div>
                                <div style="
                                    display: flex;
                                    justify-content: space-between;
                                    margin-top: 15px;
                                ">
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">High</div>
                                        <div style="font-size: 20px; font-weight: bold;">28°C</div>
                                    </div>
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Low</div>
                                        <div style="font-size: 20px; font-weight: bold;">18°C</div>
                                    </div>
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Avg</div>
                                        <div style="font-size: 20px; font-weight: bold;">23°C</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Humidity Graph -->
                            <div style="
                                background: rgba(255,255,255,0.1);
                                backdrop-filter: blur(10px);
                                border-radius: 15px;
                                padding: 25px;
                            ">
                                <h4 style="margin-top: 0;">
                                    <i class="fas fa-tint"></i> Humidity (24h)
                                </h4>
                                <div class="graph-placeholder" style="
                                    height: 200px;
                                    background: linear-gradient(to right, 
                                        rgba(52, 152, 219, 0.3), 
                                        rgba(52, 152, 219, 0.1));
                                    border-radius: 10px;
                                    margin: 15px 0;
                                    position: relative;
                                ">
                                    <div style="
                                        position: absolute;
                                        top: 50%;
                                        left: 50%;
                                        transform: translate(-50%, -50%);
                                        color: white;
                                        font-size: 18px;
                                        opacity: 0.7;
                                    ">
                                        Humidity Graph
                                    </div>
                                </div>
                                <div style="
                                    display: flex;
                                    justify-content: space-between;
                                    margin-top: 15px;
                                ">
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Current</div>
                                        <div style="font-size: 20px; font-weight: bold;">65%</div>
                                    </div>
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Peak</div>
                                        <div style="font-size: 20px; font-weight: bold;">85%</div>
                                    </div>
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Trend</div>
                                        <div style="font-size: 20px; font-weight: bold;">↓</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Rainfall Graph -->
                            <div style="
                                background: rgba(255,255,255,0.1);
                                backdrop-filter: blur(10px);
                                border-radius: 15px;
                                padding: 25px;
                            ">
                                <h4 style="margin-top: 0;">
                                    <i class="fas fa-cloud-rain"></i> Rainfall (7 days)
                                </h4>
                                <div class="graph-placeholder" style="
                                    height: 200px;
                                    background: linear-gradient(to right, 
                                        rgba(41, 128, 185, 0.3), 
                                        rgba(41, 128, 185, 0.1));
                                    border-radius: 10px;
                                    margin: 15px 0;
                                    position: relative;
                                ">
                                    <div style="
                                        position: absolute;
                                        top: 50%;
                                        left: 50%;
                                        transform: translate(-50%, -50%);
                                        color: white;
                                        font-size: 18px;
                                        opacity: 0.7;
                                    ">
                                        Rainfall Graph
                                    </div>
                                </div>
                                <div style="
                                    display: flex;
                                    justify-content: space-between;
                                    margin-top: 15px;
                                ">
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Today</div>
                                        <div style="font-size: 20px; font-weight: bold;">0 mm</div>
                                    </div>
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">This Week</div>
                                        <div style="font-size: 20px; font-weight: bold;">12 mm</div>
                                    </div>
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Monthly Avg</div>
                                        <div style="font-size: 20px; font-weight: bold;">45 mm</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Wind Graph -->
                            <div style="
                                background: rgba(255,255,255,0.1);
                                backdrop-filter: blur(10px);
                                border-radius: 15px;
                                padding: 25px;
                            ">
                                <h4 style="margin-top: 0;">
                                    <i class="fas fa-wind"></i> Wind Speed
                                </h4>
                                <div class="graph-placeholder" style="
                                    height: 200px;
                                    background: linear-gradient(to right, 
                                        rgba(39, 174, 96, 0.3), 
                                        rgba(39, 174, 96, 0.1));
                                    border-radius: 10px;
                                    margin: 15px 0;
                                    position: relative;
                                ">
                                    <div style="
                                        position: absolute;
                                        top: 50%;
                                        left: 50%;
                                        transform: translate(-50%, -50%);
                                        color: white;
                                        font-size: 18px;
                                        opacity: 0.7;
                                    ">
                                        Wind Speed Graph
                                    </div>
                                </div>
                                <div style="
                                    display: flex;
                                    justify-content: space-between;
                                    margin-top: 15px;
                                ">
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Current</div>
                                        <div style="font-size: 20px; font-weight: bold;">12 km/h</div>
                                    </div>
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Gusts</div>
                                        <div style="font-size: 20px; font-weight: bold;">20 km/h</div>
                                    </div>
                                    <div>
                                        <div style="font-size: 12px; opacity: 0.7;">Direction</div>
                                        <div style="font-size: 20px; font-weight: bold;">NW</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Forecast Section -->
                    <div class="weather-forecast" style="
                        background: rgba(255,255,255,0.1);
                        backdrop-filter: blur(10px);
                        border-radius: 15px;
                        padding: 30px;
                        margin-top: 30px;
                        position: relative;
                        z-index: 2;
                    ">
                        <h3 style="margin-top: 0;">
                            <i class="fas fa-calendar-alt"></i> 5-Day Forecast
                        </h3>
                        
                        <div style="
                            display: flex;
                            justify-content: space-between;
                            flex-wrap: wrap;
                            gap: 15px;
                            margin-top: 20px;
                        ">
                            ${['Today', 'Mon', 'Tue', 'Wed', 'Thu'].map(day => `
                                <div style="
                                    flex: 1;
                                    min-width: 120px;
                                    text-align: center;
                                    background: rgba(255,255,255,0.15);
                                    padding: 20px 15px;
                                    border-radius: 10px;
                                ">
                                    <div style="font-weight: bold; margin-bottom: 10px;">${day}</div>
                                    <div style="font-size: 40px; margin: 10px 0;">
                                        ${['🌤️', '⛅', '🌧️', '🌦️', '☀️'][['Today', 'Mon', 'Tue', 'Wed', 'Thu'].indexOf(day)]}
                                    </div>
                                    <div style="display: flex; justify-content: center; gap: 10px; margin-top: 10px;">
                                        <span style="font-weight: bold; color: #ffdd00;">
                                            ${[28, 27, 22, 25, 29][['Today', 'Mon', 'Tue', 'Wed', 'Thu'].indexOf(day)]}°
                                        </span>
                                        <span style="opacity: 0.7;">
                                            ${[18, 17, 16, 15, 17][['Today', 'Mon', 'Tue', 'Wed', 'Thu'].indexOf(day)]}°
                                        </span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Animations -->
                    <style>
                        @keyframes sunPulse {
                            0% { transform: scale(1); box-shadow: 0 0 60px rgba(255, 221, 0, 0.8); }
                            100% { transform: scale(1.1); box-shadow: 0 0 80px rgba(255, 221, 0, 1); }
                        }
                        
                        @keyframes cloudMove {
                            0% { transform: translateX(-100px); }
                            100% { transform: translateX(calc(100vw + 100px)); }
                        }
                    </style>
                </div>
            `;
            
        case 'overview':
            return `
                <!-- OVERVIEW PAGE -->
                <div class="overview-page" style="
                    background: linear-gradient(135deg, #3498db, #2980b9);
                    color: white;
                    border-radius: 20px;
                    padding: 40px;
                    min-height: 500px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                ">
                    <h2 style="margin-top: 0; font-size: 36px;">
                        <i class="fas fa-globe"></i> Climate Overview
                    </h2>
                    <p style="font-size: 18px; opacity: 0.9;">
                        Comprehensive climate intelligence dashboard
                    </p>
                    
                    <div style="
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                        gap: 25px;
                        margin: 40px 0;
                    ">
                        <div style="
                            background: rgba(255,255,255,0.15);
                            backdrop-filter: blur(10px);
                            border-radius: 15px;
                            padding: 25px;
                            text-align: center;
                        ">
                            <div style="font-size: 48px; margin-bottom: 15px;">🌡️</div>
                            <h3 style="margin-top: 0;">Temperature</h3>
                            <div style="font-size: 32px; font-weight: bold;">24°C</div>
                            <div style="opacity: 0.8; margin-top: 5px;">Current</div>
                        </div>
                        
                        <div style="
                            background: rgba(255,255,255,0.15);
                            backdrop-filter: blur(10px);
                            border-radius: 15px;
                            padding: 25px;
                            text-align: center;
                        ">
                            <div style="font-size: 48px; margin-bottom: 15px;">💧</div>
                            <h3 style="margin-top: 0;">Humidity</h3>
                            <div style="font-size: 32px; font-weight: bold;">65%</div>
                            <div style="opacity: 0.8; margin-top: 5px;">Comfortable</div>
                        </div>
                        
                        <div style="
                            background: rgba(255,255,255,0.15);
                            backdrop-filter: blur(10px);
                            border-radius: 15px;
                            padding: 25px;
                            text-align: center;
                        ">
                            <div style="font-size: 48px; margin-bottom: 15px;">🌬️</div>
                            <h3 style="margin-top: 0;">Wind</h3>
                            <div style="font-size: 32px; font-weight: bold;">12 km/h</div>
                            <div style="opacity: 0.8; margin-top: 5px;">Light breeze</div>
                        </div>
                    </div>
                </div>
            `;
            
        default:
            return `
                <div class="page-content" style="
                    background: linear-gradient(135deg, #2c3e50, #34495e);
                    color: white;
                    border-radius: 20px;
                    padding: 40px;
                    min-height: 500px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                ">
                    <div>
                        <div style="font-size: 60px; margin-bottom: 20px;">
                            ${pageId === 'agriculture' ? '🌱' : 
                              pageId === 'fishing' ? '🎣' : 
                              pageId === 'solar' ? '☀️' : '📄'}
                        </div>
                        <h2 style="margin-top: 0;">
                            ${pageId.charAt(0).toUpperCase() + pageId.slice(1)} Page
                        </h2>
                        <p>Content coming soon...</p>
                    </div>
                </div>
            `;
    }
}

function loadPage(pageId) {
    console.log(`Loading initial page: ${pageId}`);
    switchPage(pageId);
}

function showPageNotification(pageId) {
    const pageNames = {
        overview: "Overview",
        weather: "Weather Forecast",
        agriculture: "Agriculture Insights",
        fishing: "Fishing Conditions",
        solar: "Solar Potential"
    };
    
    const pageColors = {
        overview: "#3498db",
        weather: "#1e3c72",
        agriculture: "#27ae60",
        fishing: "#2980b9",
        solar: "#f39c12"
    };
    
    const name = pageNames[pageId] || pageId;
    const color = pageColors[pageId] || "#3498db";
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${color};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = `✓ ${name} Page`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
    
    if (!document.querySelector('#page-notification-styles')) {
        const style = document.createElement('style');
        style.id = 'page-notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}