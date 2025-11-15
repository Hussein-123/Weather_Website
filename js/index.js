// Today Var
let todayName = document.getElementById("todayDayName");
let todayDay = document.getElementById("todayDay");
let todayMonth = document.getElementById("todayMonth");
let todayLocation = document.getElementById("location");
let todayTemp = document.getElementById("todayTemp");
let todayConditionImage = document.getElementById("todayConditionImage");
let todayCondition = document.getElementById("todayCondition");
let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");
let windDirection = document.getElementById("windDirection");

// Next day Var
let nextDay = document.getElementsByClassName("nextDayName");
let nextConditionImage = document.getElementsByClassName("nextConditionImage");
let maxTemp = document.getElementsByClassName("maxTemp");
let minTemp = document.getElementsByClassName("minTemp");
let nextCondition = document.getElementsByClassName("nextCondition");

// Search input
let searchInput = document.getElementById("searchInput");
let submitBtn = document.getElementById("submitBtn");

// Hourly forecast
let hourlyForecast = document.getElementById("hourlyForecast");

// Function get API data
async function getWeatherData(cityName) {
  let weatherDataResponse = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=12a6f66c26654840ba5215148240910&q=${cityName}&days=3`
  );
  let weatherData = await weatherDataResponse.json();
  return weatherData;
}

// Function get IP-API
async function getIpCity() {
  let ipDataResponse = await fetch("https://freeipapi.com/api/json/");
  let ipResponse = await ipDataResponse.json();
  return ipResponse;
}

// Function display today data
function displayTodayData(data) {
  let todayDate = new Date();
  todayName.innerHTML = todayDate.toLocaleDateString("en-US", {
    weekday: "long",
  });
  todayDay.innerHTML = todayDate.getDate();
  todayMonth.innerHTML = todayDate.toLocaleDateString("en-US", {
    month: "long",
  });
  todayLocation.innerHTML = data.location.name;
  todayTemp.innerHTML = data.current.temp_c + `<sup>o</sup> C`;
  todayConditionImage.setAttribute("src", data.current.condition.icon);
  todayCondition.innerHTML = data.current.condition.text;
  humidity.innerHTML = data.current.humidity + "%";
  wind.innerHTML = data.current.wind_kph + "km/h";
  windDirection.innerHTML = data.current.wind_dir;
}

// Function display next data
function displayNextData(data) {
  let forecastData = data.forecast.forecastday;
  for (let i = 0; i < 2; i++) {
    let nextDate = new Date(forecastData[i + 1].date);
    nextDay[i].innerHTML = nextDate.toLocaleDateString("en-US", {
      weekday: "long",
    });
    nextConditionImage[i].setAttribute(
      "src",
      forecastData[i + 1].day.condition.icon
    );
    maxTemp[i].innerHTML = forecastData[i + 1].day.maxtemp_c + `<sup>o</sup> C`;
    minTemp[i].innerHTML = forecastData[i + 1].day.mintemp_c + `<sup>o</sup> C`;
    nextCondition[i].innerHTML = forecastData[i + 1].day.condition.text;
  }
}

// Function display hourly forecast
function displayHourlyForecast(data) {
  // Check if hourly forecast element exists
  const hourlyElement = document.getElementById("hourlyForecast");

  if (!hourlyElement) {
    console.error("Hourly forecast element not found");
    return;
  }

  if (
    !data.forecast ||
    !data.forecast.forecastday ||
    !data.forecast.forecastday[0] ||
    !data.forecast.forecastday[0].hour
  ) {
    hourlyElement.innerHTML =
      '<p style="text-align:center; color:#bfc1c8; padding:20px;">Hourly forecast data not available</p>';
    return;
  }

  const currentHour = new Date().getHours();
  const todayHours = data.forecast.forecastday[0].hour;
  const tomorrowHours = data.forecast.forecastday[1]
    ? data.forecast.forecastday[1].hour
    : [];

  // Create container with navigation buttons
  hourlyElement.innerHTML = `
    <div class="hourly-container">
      <div class="hourly-scroll" id="hourlyScrollContainer"></div>
    </div>
  `;

  const scrollContainer = document.getElementById("hourlyScrollContainer");

  // Show next 24 hours starting from current hour
  let hoursDisplayed = 0;

  // Add remaining hours from today
  for (let i = currentHour; i < 24 && hoursDisplayed < 24; i++) {
    const hourData = todayHours[i];
    if (hourData) {
      createHourlyItem(hourData, scrollContainer);
      hoursDisplayed++;
    }
  }

  // Add hours from tomorrow if needed
  for (let i = 0; i < tomorrowHours.length && hoursDisplayed < 24; i++) {
    const hourData = tomorrowHours[i];
    if (hourData) {
      createHourlyItem(hourData, scrollContainer);
      hoursDisplayed++;
    }
  }

  // Add scroll navigation functionality
  setupScrollNavigation(scrollContainer);
}

// Function to setup scroll navigation
function setupScrollNavigation(container) {
  const prevBtn = container.parentElement.querySelector(".hourly-nav.prev");
  const nextBtn = container.parentElement.querySelector(".hourly-nav.next");

  function updateNavButtons() {
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (prevBtn && nextBtn) {
      prevBtn.style.opacity = container.scrollLeft <= 0 ? "0.5" : "1";
      nextBtn.style.opacity = container.scrollLeft >= maxScroll ? "0.5" : "1";
    }
  }

  if (container) {
    container.addEventListener("scroll", updateNavButtons);
    updateNavButtons();

    // Auto-scroll to current hour
    setTimeout(() => {
      const currentHourElement = container.querySelector(".current-hour");
      if (currentHourElement) {
        const containerCenter = container.clientWidth / 2;
        const elementCenter =
          currentHourElement.offsetLeft + currentHourElement.clientWidth / 2;
        container.scrollTo({
          left: Math.max(0, elementCenter - containerCenter),
          behavior: "smooth",
        });
      }
    }, 500);
  }
}

// Helper function to create hourly items
function createHourlyItem(hourData, container) {
  const hourTime = new Date(hourData.time);
  const hour = hourTime.getHours();
  const currentTime = new Date();
  const isCurrentHour =
    hour === currentTime.getHours() &&
    hourTime.toDateString() === currentTime.toDateString();

  const hourlyItem = document.createElement("div");
  hourlyItem.className = isCurrentHour
    ? "hourly-item current-hour"
    : "hourly-item";

  // Add animation delay for staggered loading effect
  const itemIndex = container.children.length;
  hourlyItem.style.animationDelay = `${itemIndex * 0.1}s`;

  // Get additional weather details
  const windSpeed = Math.round(hourData.wind_kph);
  const humidity = hourData.humidity;
  const chanceOfRain = hourData.chance_of_rain || 0;

  hourlyItem.innerHTML = `
    <div class="hourly-time">
      ${isCurrentHour ? "Now" : formatHour(hour)}
    </div>
    <div class="hourly-icon">
      <img src="https:${hourData.condition.icon}" alt="${
    hourData.condition.text
  }" loading="lazy">
    </div>
    <div class="hourly-temp">
      ${Math.round(hourData.temp_c)}°C
    </div>
    <div class="hourly-condition">
      ${hourData.condition.text}
    </div>
    <div class="hourly-details">
      <div class="hourly-wind" title="Wind Speed">
        <i class="fas fa-wind"></i>
        <span>${windSpeed}</span>
      </div>
      <div class="hourly-humidity" title="Humidity">
        <i class="fas fa-tint"></i>
        <span>${humidity}%</span>
      </div>
    </div>
    ${
      chanceOfRain > 0
        ? `<div class="rain-chance" style="font-size: 0.7rem; color: #64b5f6; margin-top: 5px;"><i class="fas fa-umbrella"></i> ${chanceOfRain}%</div>`
        : ""
    }
  `;

  container.appendChild(hourlyItem);
}

// Helper function to format hour
function formatHour(hour) {
  if (hour === 0) return "12 AM";
  if (hour === 12) return "12 PM";
  return hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
}

// Function start Website
async function startWeb(cityName) {
  try {
    // Show loading state for hourly forecast
    const hourlyElement = document.getElementById("hourlyForecast");
    if (hourlyElement) {
      hourlyElement.innerHTML =
        '<div style="text-align:center; color:#bfc1c8; padding:20px;"><i class="fas fa-spinner fa-spin"></i> Loading hourly forecast...</div>';
    }

    let weatherData = await getWeatherData(cityName);
    if (!weatherData.error) {
      displayTodayData(weatherData);
      displayNextData(weatherData);
      displayHourlyForecast(weatherData);
    } else {
      console.error("API Error:", weatherData.error);
      if (hourlyElement) {
        hourlyElement.innerHTML =
          '<p style="text-align:center; color:#ff6b6b; padding:20px;">Failed to load hourly forecast</p>';
      }
    }
  } catch (error) {
    console.error("Error fetching weather data:", error);
    const hourlyElement = document.getElementById("hourlyForecast");
    if (hourlyElement) {
      hourlyElement.innerHTML =
        '<p style="text-align:center; color:#ff6b6b; padding:20px;">Failed to load hourly forecast</p>';
    }
  }
}

async function getCity() {
  try {
    let city = await getIpCity();
    startWeb(city.cityName);
  } catch (error) {
    console.error("Failed to get city from IP:", error);
    // Fallback to a default city if IP detection fails
    startWeb("Ismailia");
  }
}

searchInput.addEventListener("input", function () {
  if (searchInput.value.trim().length > 0) {
    startWeb(searchInput.value);
  }
});

submitBtn.addEventListener("click", function () {
  if (searchInput.value.trim().length > 0) {
    startWeb(searchInput.value);
  }
});

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  getCity();
});

// Also initialize if DOM is already loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", getCity);
} else {
  getCity();
}
