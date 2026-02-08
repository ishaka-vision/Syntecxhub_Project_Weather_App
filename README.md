# Live Weather Application

A clean, responsive, real-time weather application that fetches live weather data from OpenWeatherMap API. Search for any city in the world and instantly view current weather conditions with detailed metrics.

## 🌟 Features

- **Real-Time Weather Data**: Fetches live weather from OpenWeatherMap API
- **City Search**: Search any city by name with instant results
- **Comprehensive Weather Info**: 
  - Current temperature
  - Humidity levels
  - Wind speed
  - "Feels like" temperature
  - Atmospheric pressure
  - Weather condition with dynamic icons
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Error Handling**: Graceful error messages for invalid cities and network issues
- **Modern UI**: Beautiful gradient design with smooth animations
- **Async/Await**: Clean, modern JavaScript using async/await for API calls

## 📋 Requirements Met

✅ API Integration - OpenWeatherMap API for live weather data  
✅ API Error Handling - Graceful handling with user-friendly messages  
✅ Weather Display - City name, temperature, humidity, and condition icons  
✅ Search Functionality - Dynamic city search with validation  
✅ Async/Await - Modern asynchronous JavaScript patterns  
✅ DOM Updates - Dynamic UI rendering based on API responses  
✅ Responsive Design - Mobile-first responsive CSS  
✅ Modular Code - Well-organized, readable JavaScript functions  

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with gradients, animations, and flexbox/grid
- **JavaScript (Vanilla)** - Async/await, event handling, DOM manipulation
- **OpenWeatherMap API** - Real-time weather data

## 📱 Responsive Breakpoints

- **Desktop**: Full layout with optimized spacing
- **Tablet** (≤ 768px): Adjusted grid and font sizes
- **Mobile** (≤ 480px): Single-column layout with touch-friendly buttons

## 🚀 Setup & How to Use

### Setup (One-time)
1. Get a **free API key** from [OpenWeatherMap](https://openweathermap.org/api)
   - Click "Sign Up" and create an account
   - Go to "API keys" tab
   - Copy your "Default API Key"
2. Open `script.js` in your text editor
3. Find line 7: `const API_KEY = 'YOUR_API_KEY_HERE';`
4. Replace `'YOUR_API_KEY_HERE'` with your actual API key
5. Save the file

### Using the App
1. Open `index.html` in a web browser
2. Enter a city name in the search input
3. Click "Search" or press Enter
4. View the current weather data
5. Search for another city anytime

## 📁 File Structure

```
weather-app/
├── index.html      # HTML structure with semantic markup
├── styles.css      # Responsive CSS with modern design
├── script.js       # JavaScript with async/await API integration
└── README.md       # Project documentation
```

## 🔑 API Key

The app includes a demo API key. For production use, get your free API key from:
[OpenWeatherMap](https://openweathermap.org/api)

Replace the `API_KEY` in `script.js` with your own key for reliability.

## 🎨 Design Features

- **Gradient Backgrounds**: Modern color scheme with purple, blue, and cyan tones
- **Smooth Animations**: Fade-in effects for weather data, spin animation for loading
- **Interactive Elements**: Hover effects on buttons and detail cards
- **Weather Icons**: Dynamic icons from OpenWeatherMap matching conditions
- **Clear Typography**: High contrast and readable font hierarchy

## 🧪 Testing

Try searching for these cities:
- London
- New York
- Tokyo
- Sydney
- Paris

## 📝 Notes

- The app uses metric units (Celsius, m/s) for measurements
- Wind speed is displayed in meters per second (m/s)
- Pressure is shown in hectopascals (hPa)
- Last update time is displayed in the footer
- Empty search inputs are prevented with validation

## 🔄 Future Enhancements

- 5-day forecast
- Favorite cities management
- Local storage for saved searches
- Dark/Light theme toggle
- Weather alerts and warnings
- Geolocation-based weather

## 📄 License

This project is open source and available for educational purposes.

---

Built with ❤️ as a weather app learning project
"# Syntecxhub_Project_Weather_App" 
"# Syntecxhub_Project_Weather_App" 
