
const API_KEY = '7e74a7eb7cc79816c6c1e824dcb9bc66'; // Replace with your OpenWeatherMap API key
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const GEO_API_URL = 'https://api.openweathermap.org/geo/1.0/direct';

// Demo mode - set to true to test with sample data, false for real API
const DEMO_MODE = true;

// ==================== DOM Elements ====================
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherContainer = document.getElementById('weatherContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const welcomeSection = document.getElementById('welcomeSection');
const errorMessage = document.getElementById('error-message');

// Weather display elements
const cityName = document.getElementById('cityName');
const dateDisplay = document.getElementById('dateDisplay');
const weatherIcon = document.getElementById('weatherIcon');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weatherDescription');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const feelsLike = document.getElementById('feelsLike');
const pressure = document.getElementById('pressure');
const lastUpdated = document.getElementById('lastUpdated');

// ==================== Event Listeners ====================
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// ==================== Main Functions ====================

/**
 * Handle search button click and Enter key press
 */
async function handleSearch() {
    const city = cityInput.value.trim();
    
    // Validation
    if (!city) {
        displayError('Please enter a city name');
        return;
    }

    if (city.length < 2) {
        displayError('City name must be at least 2 characters');
        return;
    }

    clearError();
    showLoading(true);
    hideWelcome();

    try {
        const weatherData = await fetchWeatherData(city);
        displayWeather(weatherData);
        cityInput.value = '';
    } catch (error) {
        displayError(error.message);
        showLoading(false);
    }
}

/**
 * Fetch weather data from OpenWeatherMap API
 * @param {string} city - City name to fetch weather for
 * @returns {Promise<Object>} Weather data object
 */
async function fetchWeatherData(city) {
    try {
        // Make the API request
        const response = await fetch(
            `${API_BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error('API key is invalid. Please contact the developer.');
            } else {
                throw new Error(`API Error: ${response.status}`);
            }
        }

        const data = await response.json();
        return data;
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Network error. Please check your internet connection.');
        }
        throw error;
    }
}

/**
 * Display weather data on the page
 * @param {Object} data - Weather data from API
 */
function displayWeather(data) {
    try {
        // Get the weather icon URL
        const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
        
        // Update city and date
        cityName.textContent = `${data.name}, ${data.sys.country}`;
        dateDisplay.textContent = new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        // Update weather icon and description
        weatherIcon.src = iconUrl;
        weatherIcon.alt = data.weather[0].description;
        weatherDescription.textContent = data.weather[0].description;

        // Update temperature
        temperature.textContent = `${Math.round(data.main.temp)}°C`;

        // Update weather details
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${data.wind.speed} m/s`;
        feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
        pressure.textContent = `${data.main.pressure} hPa`;

        // Update last updated time
        const now = new Date();
        lastUpdated.textContent = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
        });

        // Show weather container and hide loading
        showLoading(false);
        weatherContainer.classList.remove('hidden');
    } catch (error) {
        displayError('Error processing weather data. Please try again.');
        showLoading(false);
    }
}

/**
 * Display error message
 * @param {string} message - Error message to display
 */
function displayError(message) {
    errorMessage.textContent = '⚠️ ' + message;
    errorMessage.style.display = 'block';
}

/**
 * Clear error message
 */
function clearError() {
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
}

/**
 * Show/hide loading spinner
 * @param {boolean} show - Whether to show the spinner
 */
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.remove('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
}

/**
 * Hide welcome section
 */
function hideWelcome() {
    welcomeSection.style.display = 'none';
}

/**
 * Show welcome section
 */
function showWelcome() {
    welcomeSection.style.display = 'block';
}

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', () => {
    showWelcome();
    cityInput.focus();
});
