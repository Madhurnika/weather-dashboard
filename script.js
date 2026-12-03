
// =====================================
// 1. API CONFIGURATION
// =====================================

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";


// =====================================
// 2. GET HTML ELEMENTS
// =====================================

const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("search-btn");
const status = document.getElementById("status");

const weatherContainer =
    document.getElementById("weather-container");

const currentWeather =
    document.getElementById("current-weather");

const forecastContainer =
    document.getElementById("forecast-container");


// =====================================
// 3. WEATHER CODE MAPPING
// =====================================

const weatherCodes = {
    0: { label: "Clear Sky", icon: "☀️" },
    1: { label: "Mainly Clear", icon: "🌤️" },
    2: { label: "Partly Cloudy", icon: "⛅" },
    3: { label: "Overcast", icon: "☁️" },
    45: { label: "Foggy", icon: "🌫️" },
    48: { label: "Depositing Rime Fog", icon: "🌫️" },
    51: { label: "Light Drizzle", icon: "🌦️" },
    53: { label: "Moderate Drizzle", icon: "🌦️" },
    55: { label: "Dense Drizzle", icon: "🌧️" },
    61: { label: "Slight Rain", icon: "🌧️" },
    63: { label: "Moderate Rain", icon: "🌧️" },
    65: { label: "Heavy Rain", icon: "🌧️" },
    71: { label: "Slight Snow", icon: "🌨️" },
    73: { label: "Moderate Snow", icon: "❄️" },
    75: { label: "Heavy Snow", icon: "❄️" },
    77: { label: "Snow Grains", icon: "❄️" },
    80: { label: "Rain Showers", icon: "🌦️" },
    81: { label: "Moderate Showers", icon: "🌧️" },
    82: { label: "Violent Showers", icon: "⛈️" },
    85: { label: "Snow Showers", icon: "🌨️" },
    86: { label: "Heavy Snow Showers", icon: "❄️" },
    95: { label: "Thunderstorm", icon: "⛈️" },
    96: { label: "Thunderstorm with Hail", icon: "⛈️" },
    99: { label: "Heavy Thunderstorm", icon: "⛈️" }
};


// =====================================
// 4. FIND CITY USING GEOCODING API
// =====================================

async function findCity(name) {

    const url =
        `${GEOCODING_API}?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("The search service is not responding.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please try another city.");
    }

    const city = data.results[0];

    return {
        name: city.name,
        country: city.country || "Unknown country",
        latitude: city.latitude,
        longitude: city.longitude
    };
}


// =====================================
// 5. FETCH WEATHER DATA
// =====================================

async function getWeather(latitude, longitude) {

    const url =
        `${WEATHER_API}?latitude=${latitude}` +
        `&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
        `&forecast_days=5&timezone=auto`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not load the weather forecast.");
    }

    return await response.json();
}


// =====================================
// 6. GET WEATHER INFORMATION
// =====================================

function getWeatherInfo(code) {

    return weatherCodes[code] || {
        label: "Unknown Weather",
        icon: "🌍"
    };

}


// =====================================
// 7. DISPLAY CURRENT WEATHER
// =====================================

function renderCurrentWeather(city, weather) {

    const current = weather.current;

    const info = getWeatherInfo(current.weather_code);

    currentWeather.innerHTML = "";

    const heading = document.createElement("h2");
    heading.className = "city-name";
    heading.textContent = `${city.name}, ${city.country}`;

    const date = document.createElement("p");
    date.className = "current-date";
    date.textContent = new Date().toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    const icon = document.createElement("div");
    icon.className = "weather-icon";
    icon.textContent = info.icon;

    const temperature = document.createElement("div");
    temperature.className = "temperature";
    temperature.textContent =
        `${Math.round(current.temperature_2m)}°C`;

    const description = document.createElement("p");
    description.className = "weather-description";
    description.textContent = info.label;

    const details = document.createElement("div");
    details.className = "weather-details";

    const detailData = [
        {
            label: "Feels Like",
            value: `${Math.round(current.apparent_temperature)}°C`
        },
        {
            label: "Humidity",
            value: `${current.relative_humidity_2m}%`
        },
        {
            label: "Wind Speed",
            value: `${current.wind_speed_10m} km/h`
        }
    ];

    detailData.forEach(item => {

        const div = document.createElement("div");
        div.className = "detail-item";

        const label = document.createElement("span");
        label.textContent = item.label;

        const value = document.createElement("strong");
        value.textContent = item.value;

        div.append(label, value);
        details.appendChild(div);

    });

    currentWeather.append(
        heading,
        date,
        icon,
        temperature,
        description,
        details
    );

}


// =====================================
// 8. DISPLAY FIVE-DAY FORECAST
// =====================================

function renderForecast(weather) {

    forecastContainer.innerHTML = "";

    const daily = weather.daily;

    daily.time.forEach((date, index) => {

        const info = getWeatherInfo(
            daily.weather_code[index]
        );

        const card = document.createElement("div");
        card.className = "forecast-card";

        const day = document.createElement("p");
        day.className = "forecast-date";

        day.textContent = new Date(
            date + "T12:00:00"
        ).toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short"
        });

        const icon = document.createElement("div");
        icon.className = "forecast-icon";
        icon.textContent = info.icon;

        const description = document.createElement("p");
        description.className = "forecast-description";
        description.textContent = info.label;

        const temperature = document.createElement("div");
        temperature.className = "forecast-temp";

        const maximum = document.createElement("strong");
        maximum.textContent =
            `${Math.round(daily.temperature_2m_max[index])}°C`;

        const minimum = document.createElement("span");
        minimum.textContent =
            `Min: ${Math.round(daily.temperature_2m_min[index])}°C`;

        temperature.append(maximum, minimum);

        card.append(
            day,
            icon,
            description,
            temperature
        );

        forecastContainer.appendChild(card);

    });

}


// =====================================
// 9. SEARCH AND DISPLAY WEATHER
// =====================================

async function searchWeather(cityName) {

    if (!cityName.trim()) {
        status.textContent = "Please enter a city name.";
        return;
    }

    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    status.textContent = "Fetching weather information...";

    try {

        const city = await findCity(cityName);

        const weather = await getWeather(
            city.latitude,
            city.longitude
        );

        renderCurrentWeather(city, weather);

        renderForecast(weather);

        weatherContainer.style.display = "block";

        status.textContent =
            `Weather successfully loaded for ${city.name}!`;

        localStorage.setItem("lastCity", cityName);

    } catch (error) {

        status.textContent =
            error instanceof TypeError
                ? "Network problem. Please check your internet connection."
                : error.message;

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }

}


// =====================================
// 10. FORM SUBMISSION
// =====================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const cityName = cityInput.value.trim();

    searchWeather(cityName);

});


// =====================================
// 11. RESTORE LAST SEARCHED CITY
// =====================================

const lastCity = localStorage.getItem("lastCity");

if (lastCity) {

    cityInput.value = lastCity;

    searchWeather(lastCity);

}
