/**
 * SkyFlow Weather Dashboard Application Logic
 */

// --- WMO Weather Code Mappings & SVG Icon Definitions ---
const WEATHER_CODES = {
  0: { label: 'Clear Sky', icon: 'sunny' },
  1: { label: 'Mainly Clear', icon: 'partly-cloudy' },
  2: { label: 'Partly Cloudy', icon: 'partly-cloudy' },
  3: { label: 'Overcast', icon: 'cloudy' },
  45: { label: 'Foggy', icon: 'foggy' },
  48: { label: 'Depositing Rime Fog', icon: 'foggy' },
  51: { label: 'Light Drizzle', icon: 'rainy' },
  53: { label: 'Moderate Drizzle', icon: 'rainy' },
  55: { label: 'Dense Drizzle', icon: 'rainy' },
  56: { label: 'Light Freezing Drizzle', icon: 'rainy-snow' },
  57: { label: 'Dense Freezing Drizzle', icon: 'rainy-snow' },
  61: { label: 'Slight Rain', icon: 'rainy' },
  63: { label: 'Moderate Rain', icon: 'rainy' },
  65: { label: 'Heavy Rain', icon: 'stormy' },
  66: { label: 'Light Freezing Rain', icon: 'rainy-snow' },
  67: { label: 'Heavy Freezing Rain', icon: 'rainy-snow' },
  71: { label: 'Slight Snowfall', icon: 'snowy' },
  73: { label: 'Moderate Snowfall', icon: 'snowy' },
  75: { label: 'Heavy Snowfall', icon: 'snowy' },
  77: { label: 'Snow Grains', icon: 'snowy' },
  80: { label: 'Slight Rain Showers', icon: 'rainy' },
  81: { label: 'Moderate Rain Showers', icon: 'rainy' },
  82: { label: 'Violent Rain Showers', icon: 'stormy' },
  85: { label: 'Slight Snow Showers', icon: 'snowy' },
  86: { label: 'Heavy Snow Showers', icon: 'snowy' },
  95: { label: 'Thunderstorm', icon: 'stormy' },
  96: { label: 'Thunderstorm with Hail', icon: 'stormy' },
  99: { label: 'Heavy Thunderstorm with Hail', icon: 'stormy' }
};

// SVG Icon templates with CSS class animations
function getIconSVG(iconName, isDay = true) {
  const dayColor = '#ffb800';
  const nightColor = '#e2e8f0';
  const cloudColor = '#a0aec0';
  const rainColor = '#4facfe';
  const snowColor = '#e2e8f0';
  const lightningColor = '#ffeb3b';
  
  const sunHtml = `<circle cx="12" cy="12" r="5" fill="${dayColor}" class="sun-glow" />
                   <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke="${dayColor}" stroke-width="2" stroke-linecap="round" class="sun-glow" />`;
  const moonHtml = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="${nightColor}" stroke="${nightColor}" stroke-width="1" class="cloud-float" />`;
  const cloudHtml = `<path d="M18 10a5 5 0 0 0-9.5-2.2A4.5 4.5 0 0 0 9 17h9a4 4 0 0 0 0-8z" fill="${cloudColor}" stroke="${cloudColor}" stroke-width="1" class="cloud-float" />`;
  
  switch(iconName) {
    case 'sunny':
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none">${isDay ? sunHtml : moonHtml}</svg>`;
      
    case 'partly-cloudy':
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none">
        <g transform="translate(-1, -1)">
          ${isDay ? sunHtml : moonHtml}
        </g>
        <path d="M18 13a4 4 0 0 0-7.6-1.7A3.5 3.5 0 0 0 10 18h8a3 3 0 0 0 0-6z" fill="#ccd6f6" stroke="#ccd6f6" stroke-width="0.5" class="cloud-float" style="animation-delay: 1s;" />
      </svg>`;
      
    case 'cloudy':
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none">
        <path d="M16 14a3 3 0 0 0-5.7-1.3A2.5 2.5 0 0 0 10 17h6a2 2 0 0 0 0-4z" fill="#718096" class="cloud-float" />
        <path d="M18 10a5 5 0 0 0-9.5-2.2A4.5 4.5 0 0 0 9 17h9a4 4 0 0 0 0-8z" fill="${cloudColor}" class="cloud-float" style="animation-delay: 0.5s;" />
      </svg>`;
      
    case 'foggy':
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none" stroke="${cloudColor}" stroke-width="2" stroke-linecap="round">
        <path d="M4 10h16M4 14h16M6 18h12" class="cloud-float" />
        <path d="M18 6a4 4 0 0 0-7.6-1.7A3.5 3.5 0 0 0 10 11h8a3 3 0 0 0 0-6z" fill="${cloudColor}" opacity="0.3" class="cloud-float" />
      </svg>`;
      
    case 'rainy':
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none">
        ${cloudHtml}
        <line x1="8" y1="18" x2="8" y2="21" stroke="${rainColor}" stroke-width="2" stroke-linecap="round" class="rain-drop" />
        <line x1="12" y1="19" x2="12" y2="22" stroke="${rainColor}" stroke-width="2" stroke-linecap="round" class="rain-drop-2" />
        <line x1="16" y1="18" x2="16" y2="21" stroke="${rainColor}" stroke-width="2" stroke-linecap="round" class="rain-drop-3" />
      </svg>`;
      
    case 'rainy-snow':
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none">
        ${cloudHtml}
        <line x1="8" y1="18" x2="8" y2="21" stroke="${rainColor}" stroke-width="2" stroke-linecap="round" class="rain-drop" />
        <circle cx="12" cy="20" r="1" fill="${snowColor}" class="rain-drop-2" />
        <line x1="16" y1="18" x2="16" y2="21" stroke="${rainColor}" stroke-width="2" stroke-linecap="round" class="rain-drop-3" />
      </svg>`;
      
    case 'snowy':
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none">
        ${cloudHtml}
        <circle cx="8" cy="19" r="1.5" fill="${snowColor}" class="rain-drop" />
        <circle cx="12" cy="20" r="1.5" fill="${snowColor}" class="rain-drop-2" />
        <circle cx="16" cy="19" r="1.5" fill="${snowColor}" class="rain-drop-3" />
      </svg>`;
      
    case 'stormy':
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none">
        <path d="M18 10a5 5 0 0 0-9.5-2.2A4.5 4.5 0 0 0 9 17h9a4 4 0 0 0 0-8z" fill="#4a5568" class="cloud-float" />
        <path d="M11.5 16l-1.5 4h3l-1.5 4" stroke="${lightningColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <line x1="8" y1="18" x2="8" y2="20" stroke="${rainColor}" stroke-width="1.5" stroke-linecap="round" class="rain-drop" />
        <line x1="15" y1="18" x2="15" y2="20" stroke="${rainColor}" stroke-width="1.5" stroke-linecap="round" class="rain-drop-3" />
      </svg>`;
      
    default:
      return `<svg class="weather-svg" viewBox="0 0 24 24" fill="none">${sunHtml}</svg>`;
  }
}

// --- DOM References ---
const searchInput = document.getElementById('search-input');
const suggestionsList = document.getElementById('suggestions-list');
const geoBtn = document.getElementById('geo-btn');
const getStartedBtn = document.getElementById('get-started-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const weatherDashboard = document.getElementById('weather-dashboard');
const toast = document.getElementById('toast');

// Dashboard Update Targets
const cityNameEl = document.getElementById('city-name');
const currentDateEl = document.getElementById('current-date');
const currentTempEl = document.getElementById('current-temp');
const weatherDescriptionEl = document.getElementById('weather-description');
const tempMaxEl = document.getElementById('temp-max');
const tempMinEl = document.getElementById('temp-min');
const weatherIconContainer = document.getElementById('weather-icon-container');

const hourlyContainer = document.getElementById('hourly-container');
const weeklyContainer = document.getElementById('weekly-container');

// Metrics
const feelsLikeEl = document.getElementById('feels-like');
const feelsLikeDescEl = document.getElementById('feels-like-desc');
const windSpeedEl = document.getElementById('wind-speed');
const windDescEl = document.getElementById('wind-desc');
const humidityEl = document.getElementById('humidity');
const humidityDescEl = document.getElementById('humidity-desc');
const uvIndexEl = document.getElementById('uv-index');
const uvDescEl = document.getElementById('uv-desc');
const sunriseEl = document.getElementById('sunrise');
const sunriseDescEl = document.getElementById('sunrise-desc');
const sunsetEl = document.getElementById('sunset');
const sunsetDescEl = document.getElementById('sunset-desc');

// --- State Variables ---
let debounceTimeout = null;

// --- Helper Functions ---
function showToast(message) {
  toast.querySelector('.toast-message').textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 4000);
}

function formatDate(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });
}

function formatTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

function getDayName(isoString) {
  const date = new Date(isoString);
  const today = new Date();
  
  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

// --- Fetch Weather & Render UI ---
async function fetchWeatherData(lat, lon, locationName) {
  try {
    // Show a loading state visually
    cityNameEl.textContent = "Loading analytics...";
    welcomeScreen.classList.add('hidden');
    weatherDashboard.classList.remove('hidden');

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`
    );
    
    if (!response.ok) throw new Error("Weather service failure");
    
    const data = await response.json();
    renderWeatherDashboard(data, locationName);
  } catch (error) {
    console.error(error);
    showToast("Unable to fetch weather data. Please try again.");
    welcomeScreen.classList.remove('hidden');
    weatherDashboard.classList.add('hidden');
  }
}

function renderWeatherDashboard(data, locationName) {
  const current = data.current;
  const daily = data.daily;
  const hourly = data.hourly;
  
  // 1. Current Weather
  cityNameEl.textContent = locationName;
  currentDateEl.textContent = formatDate(current.time);
  currentTempEl.textContent = Math.round(current.temperature_2m);
  
  const weatherState = WEATHER_CODES[current.weather_code] || { label: 'Unknown', icon: 'sunny' };
  weatherDescriptionEl.textContent = weatherState.label;
  
  tempMaxEl.textContent = Math.round(daily.temperature_2m_max[0]);
  tempMinEl.textContent = Math.round(daily.temperature_2m_min[0]);
  
  // Weather Icon
  weatherIconContainer.innerHTML = getIconSVG(weatherState.icon, current.is_day === 1);
  
  // 2. Metrics Setup
  const feelsLike = Math.round(current.apparent_temperature);
  feelsLikeEl.textContent = feelsLike;
  const diff = feelsLike - Math.round(current.temperature_2m);
  if (Math.abs(diff) <= 1) {
    feelsLikeDescEl.textContent = "Similar to the actual temperature.";
  } else if (diff > 1) {
    feelsLikeDescEl.textContent = "Humidity makes it feel warmer.";
  } else {
    feelsLikeDescEl.textContent = "Wind chill makes it feel colder.";
  }
  
  // Wind
  const wind = current.wind_speed_10m;
  windSpeedEl.textContent = wind;
  if (wind < 11) {
    windDescEl.textContent = "Light air or gentle breeze.";
  } else if (wind < 28) {
    windDescEl.textContent = "Moderate wind, comfortable.";
  } else {
    windDescEl.textContent = "Strong wind, caution outdoors.";
  }
  
  // Humidity
  const hum = current.relative_humidity_2m;
  humidityEl.textContent = hum;
  if (hum < 30) {
    humidityDescEl.textContent = "Dry air. Ideal for cooling.";
  } else if (hum < 60) {
    humidityDescEl.textContent = "Optimal humidity levels.";
  } else {
    humidityDescEl.textContent = "Sticky, humid atmosphere.";
  }
  
  // UV Index
  const uv = daily.uv_index_max[0];
  uvIndexEl.textContent = uv;
  if (uv <= 2) {
    uvDescEl.textContent = "Low risk. Safe to stay outside.";
  } else if (uv <= 5) {
    uvDescEl.textContent = "Moderate risk. Wear sunscreen.";
  } else if (uv <= 7) {
    uvDescEl.textContent = "High risk. Protect skin and eyes.";
  } else {
    uvDescEl.textContent = "Extreme risk. Avoid midday sun.";
  }
  
  // Sunrise/Sunset
  sunriseEl.textContent = formatTime(daily.sunrise[0]);
  sunsetEl.textContent = formatTime(daily.sunset[0]);
  
  // Descriptions
  const riseDate = new Date(daily.sunrise[0]);
  const setDate = new Date(daily.sunset[0]);
  const daylightHours = Math.round((setDate - riseDate) / (1000 * 60 * 60));
  sunriseDescEl.textContent = `Sunrise at ${formatTime(daily.sunrise[0])}`;
  sunsetDescEl.textContent = `Approx. ${daylightHours} hours of daylight today.`;

  // 3. Hourly Scrollable list
  hourlyContainer.innerHTML = '';
  const now = new Date();
  let hourlyCounter = 0;
  
  for (let i = 0; i < hourly.time.length; i++) {
    const itemDate = new Date(hourly.time[i]);
    // Start hourly forecast from the current hour onwards, cap at 24 items
    if (itemDate >= now || i === 0 || hourlyCounter > 0) {
      if (hourlyCounter >= 24) break;
      
      const itemTemp = Math.round(hourly.temperature_2m[i]);
      const itemTime = formatTime(hourly.time[i]).split(':00').join(''); // Short format
      const itemCode = hourly.weather_code[i];
      const itemState = WEATHER_CODES[itemCode] || { label: 'Unknown', icon: 'sunny' };
      
      // Determine if day or night for hourly
      const hour = itemDate.getHours();
      const isDayHour = hour > 6 && hour < 19;
      
      const itemEl = document.createElement('div');
      itemEl.className = 'hourly-item';
      itemEl.innerHTML = `
        <span class="hourly-time">${itemTime}</span>
        ${getIconSVG(itemState.icon, isDayHour)}
        <span class="hourly-temp">${itemTemp}°</span>
      `;
      hourlyContainer.appendChild(itemEl);
      hourlyCounter++;
    }
  }
  
  // 4. 7-Day Forecast list
  weeklyContainer.innerHTML = '';
  for (let i = 0; i < daily.time.length; i++) {
    const dayName = getDayName(daily.time[i]);
    const maxTemp = Math.round(daily.temperature_2m_max[i]);
    const minTemp = Math.round(daily.temperature_2m_min[i]);
    const code = daily.weather_code[i];
    const state = WEATHER_CODES[code] || { label: 'Unknown', icon: 'sunny' };
    
    const rowEl = document.createElement('div');
    rowEl.className = 'weekly-row';
    rowEl.innerHTML = `
      <span class="weekly-day">${dayName}</span>
      ${getIconSVG(state.icon, true)}
      <div class="weekly-temp-range">
        <span class="weekly-max">${maxTemp}°</span>
        <span class="weekly-min">${minTemp}°</span>
      </div>
    `;
    weeklyContainer.appendChild(rowEl);
  }
}

// --- Autocomplete City Search ---
async function fetchCitySuggestions(query) {
  if (query.trim().length < 2) {
    suggestionsList.classList.add('hidden');
    return;
  }
  
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
    );
    if (!response.ok) throw new Error("Search service failure");
    
    const data = await response.json();
    renderSuggestions(data.results || []);
  } catch (error) {
    console.error("Geocoding fetch error:", error);
  }
}

function renderSuggestions(results) {
  suggestionsList.innerHTML = '';
  if (results.length === 0) {
    const li = document.createElement('li');
    li.style.cursor = 'default';
    li.innerHTML = `<span class="city-name" style="color: var(--text-muted)">No cities found</span>`;
    suggestionsList.appendChild(li);
    suggestionsList.classList.remove('hidden');
    return;
  }
  
  results.forEach(city => {
    const li = document.createElement('li');
    const admin = [city.admin1, city.country].filter(Boolean).join(', ');
    li.innerHTML = `
      <span class="city-name">${city.name}</span>
      <span class="city-admin">${admin}</span>
    `;
    li.addEventListener('click', () => {
      suggestionsList.classList.add('hidden');
      searchInput.value = city.name;
      fetchWeatherData(city.latitude, city.longitude, `${city.name}, ${city.country}`);
    });
    suggestionsList.appendChild(li);
  });
  suggestionsList.classList.remove('hidden');
}

// --- Geolocation Handler ---
async function triggerGeolocation() {
  if (!navigator.geolocation) {
    showToast("Geolocation is not supported by your browser.");
    return;
  }
  
  geoBtn.disabled = true;
  geoBtn.style.opacity = '0.5';
  
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      let locationLabel = "My Location";
      
      try {
        // Try reverse geocoding via OSM Nominatim
        const revGeo = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`,
          { headers: { 'User-Agent': 'SkyFlow-Weather-Dashboard-Agentic-App' } }
        );
        if (revGeo.ok) {
          const revData = await revGeo.json();
          locationLabel = revData.address.city || revData.address.town || revData.address.village || revData.address.state || "My Location";
          if (revData.address.country) {
            locationLabel += `, ${revData.address.country}`;
          }
        }
      } catch (e) {
        console.warn("Reverse geocode failed, falling back to coords name", e);
      }
      
      await fetchWeatherData(latitude, longitude, locationLabel);
      geoBtn.disabled = false;
      geoBtn.style.opacity = '1';
    },
    (error) => {
      console.warn("Geolocation permission/service error:", error);
      showToast("Location access denied or timed out. Please search for a city.");
      geoBtn.disabled = false;
      geoBtn.style.opacity = '1';
    },
    { timeout: 8000 }
  );
}

// --- Event Listeners ---
searchInput.addEventListener('input', (e) => {
  clearTimeout(debounceTimeout);
  const val = e.target.value;
  debounceTimeout = setTimeout(() => {
    fetchCitySuggestions(val);
  }, 300);
});

// Close suggestions dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrapper')) {
    suggestionsList.classList.add('hidden');
  }
});

geoBtn.addEventListener('click', triggerGeolocation);
getStartedBtn.addEventListener('click', triggerGeolocation);

// Fallback search trigger on ENTER
searchInput.addEventListener('keypress', async (e) => {
  if (e.key === 'Enter') {
    const val = searchInput.value.trim();
    if (val.length >= 2) {
      suggestionsList.classList.add('hidden');
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(val)}&count=1&language=en&format=json`
        );
        const data = await response.json();
        if (data.results && data.results.length > 0) {
          const city = data.results[0];
          fetchWeatherData(city.latitude, city.longitude, `${city.name}, ${city.country}`);
        } else {
          showToast(`City "${val}" not found.`);
        }
      } catch (err) {
        showToast("Error searching city.");
      }
    }
  }
});

// Initialize with a beautiful loading skeleton or welcome
// User can click "Use Current Location" or type a search.
console.log("SkyFlow Dashboard Initialized.");
