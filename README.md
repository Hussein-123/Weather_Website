# Weather Website 🌤️

A modern, responsive weather application that provides current weather conditions and forecasts for any location worldwide.

![Weather Website](https://img.shields.io/badge/Weather-App-blue) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

## ✨ Features

- **Current Weather Display**: Real-time weather conditions including temperature, humidity, wind speed, and direction
- **3-Day Forecast**: Extended weather forecast with maximum and minimum temperatures
- **24-Hour Hourly Forecast**: Detailed hourly weather predictions with additional details like wind and humidity
- **Location Search**: Search for weather in any city worldwide
- **Auto-Location Detection**: Automatically detects user's location using IP geolocation
- **Responsive Design**: Fully responsive layout that works on all devices
- **Weather Icons**: Dynamic weather condition icons
- **Newsletter Subscription**: Email subscription feature for weather updates
- **Social Media Integration**: Social media links in the footer

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with custom properties and responsive design
- **JavaScript (ES6+)**: Asynchronous API calls, DOM manipulation, and interactive features
- **Bootstrap 5**: Responsive grid system and UI components
- **Font Awesome**: Icons for weather conditions and UI elements
- **Google Fonts**: Roboto font family for typography

## 📡 APIs Used

- **WeatherAPI.com**: Primary weather data source
  - Current weather conditions
  - 3-day forecast
  - Hourly forecast data
- **FreeIPAPI.com**: IP-based geolocation for auto-detecting user's city

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for API calls
- A WeatherAPI.com API key (current key included for demo purposes)

### Installation

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   # or download and extract the ZIP file
   ```

2. **Navigate to the project directory**

   ```bash
   cd "Assignment 11 (Weather Website)"
   ```

3. **Open the application**

   - Option 1: Open `index.html` directly in your web browser
   - Option 2: Use a local server (recommended for development):

     ```bash
     # Using Python
     python -m http.server 8000

     # Using Node.js
     npx serve .

     # Using Live Server extension in VS Code
     ```

4. **Access the application**
   - Direct file: Open `index.html` in browser
   - Local server: Navigate to `http://localhost:8000`

## 📁 Project Structure

```
Weather Website/
├── index.html              # Main HTML file
├── README.md              # Project documentation
├── css/
│   ├── all.min.css        # Font Awesome icons
│   ├── bootstrap.min.css  # Bootstrap framework
│   └── style.css          # Custom styles
├── js/
│   ├── bootstrap.bundle.min.js  # Bootstrap JavaScript
│   └── index.js           # Main application logic
├── image/
│   ├── logo@2x.png        # Application logo
│   ├── 113.png           # Weather condition icons
│   └── 113 (1).png       # Additional weather icons
└── webfonts/              # Font Awesome webfonts
```

## 🎯 How to Use

1. **Automatic Location**: The app will automatically detect your location and show weather
2. **Manual Search**: Use the search bar to find weather for any city
3. **View Forecast**:
   - Current weather is displayed in the main card
   - 2-day forecast is shown in additional cards
   - 24-hour forecast is displayed below with detailed hourly data
4. **Subscribe**: Enter your email in the footer to subscribe to weather updates

## ⚙️ Configuration

### API Key Setup

To use your own WeatherAPI key:

1. Sign up at [WeatherAPI.com](https://www.weatherapi.com/)
2. Get your free API key
3. Replace the API key in `js/index.js`:
   ```javascript
   // Line ~22 in index.js
   `https://api.weatherapi.com/v1/forecast.json?key=YOUR_API_KEY_HERE&q=${cityName}&days=3`;
   ```

### Customization

- **Colors**: Modify CSS custom properties in `css/style.css`
- **Fonts**: Change Google Fonts imports in `index.html`
- **Layout**: Adjust Bootstrap classes and custom CSS
- **API Parameters**: Modify forecast days, units, or language in the API call

## 🌟 Key Features Explained

### Weather Data Display

- **Current Conditions**: Temperature, weather description, humidity, wind speed and direction
- **Forecast Cards**: Clean, card-based layout for multi-day forecasts
- **Hourly Timeline**: Scrollable 24-hour forecast with detailed information

### User Experience

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Loading States**: Visual feedback during data loading
- **Error Handling**: Graceful handling of API errors and network issues
- **Auto-scroll**: Hourly forecast automatically scrolls to current hour

### Technical Features

- **Async/Await**: Modern JavaScript for API calls
- **DOM Manipulation**: Dynamic content updates without page reload
- **Event Listeners**: Interactive search and navigation
- **Date Formatting**: Localized date and time display

## 🔧 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📱 Responsive Breakpoints

- **Mobile**: < 576px
- **Tablet**: 576px - 992px
- **Desktop**: > 992px

## 🐛 Troubleshooting

### Common Issues

1. **Weather data not loading**

   - Check internet connection
   - Verify API key is valid
   - Check browser console for errors

2. **Location not detected**

   - Allow location permissions in browser
   - Try manual search instead
   - Check if IP geolocation service is accessible

3. **Styling issues**
   - Ensure all CSS files are loaded
   - Check for browser compatibility
   - Verify Font Awesome and Bootstrap CDNs

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is part of Route Front-End Development Assignment. Feel free to use it for learning purposes.

## 👨‍💻 Author

Created as Assignment 11 for Route Front-End Development Course

## 🙏 Acknowledgments

- [WeatherAPI.com](https://www.weatherapi.com/) for weather data
- [Bootstrap](https://getbootstrap.com/) for responsive framework
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) for typography
- [FreeIPAPI](https://freeipapi.com/) for geolocation services

---

⭐ If you found this project helpful, please consider giving it a star!
