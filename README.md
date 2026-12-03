# Live Weather Dashboard

A responsive Live Weather Dashboard built using HTML, CSS, and JavaScript. It fetches real-time weather information and five-day forecasts using the free Open-Meteo API.

## Features

- Search weather by city name
- Display current temperature and weather conditions
- Weather icons and descriptions
- Five-day weather forecast
- Feels-like temperature
- Humidity and wind speed
- Loading and error messages
- Input validation
- Remembers the last searched city using Local Storage
- Responsive design for mobile and desktop

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Async/Await
- Open-Meteo Geocoding API
- Open-Meteo Forecast API
- Local Storage

## APIs Used

- Geocoding API: https://geocoding-api.open-meteo.com/
- Weather Forecast API: https://open-meteo.com/

## How to Run

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` using Live Server.
4. Enter a city name and click Search.

## Error Handling

The application handles empty inputs, invalid city names, unsuccessful API responses, and network errors with appropriate messages. The search button is disabled while weather information is loading.

## Project Purpose

This project was developed as part of the InternCircle Full Stack Web Development Internship to practice asynchronous JavaScript, API integration, dynamic DOM manipulation, and responsive web development.

## Author

K. Madhurnika

---

**Weather data provided by Open-Meteo.**