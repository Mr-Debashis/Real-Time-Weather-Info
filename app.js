// OpenWeatherMap API Key
const apiKey = "fe5f53c87b9348a4d5855b6ee8280481";

// Initialize Leaflet map
const map = L.map('map').setView([23.480175, 79.627513], 8);



// Add OpenStreetMap tile layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright"></a> Create By ~ Debashis Patra'
}).addTo(map);

// Variable to store current marker
let currentMarker = null;

// Function to fetch weather data
async function fetchWeatherData(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// Convert wind direction (degrees) to readable arrow rotation
function getWindRotation(degrees) {
  return `rotate(${degrees}deg)`;
}

// Function to update UI with weather info
function updateWeatherInfo(data) {
  document.getElementById('city-name').innerText = `City: ${data.name}`;
  document.getElementById('temperature').innerText = `Temperature: ${data.main.temp}°C`;
  document.getElementById('humidity').innerText = `Humidity: ${data.main.humidity}%`;
  document.getElementById('weather-description').innerText = `Description: ${data.weather[0].description}`;

  // Update weather name and icon
  document.getElementById('weather-name').innerText = data.weather[0].main;
  const weatherIcon = document.getElementById('weather-icon');
  weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherIcon.style.display = 'block';

  // Update wind info
  document.getElementById('wind-speed').innerText = `Wind Speed: ${data.wind.speed} m/s`;
  const windArrow = document.getElementById('wind-arrow');
  windArrow.src = "images/arrow.png"; // Wind arrow icon
  windArrow.style.transform = getWindRotation(data.wind.deg);

  // To visible the weather img/icon
  windArrow.style.display = 'block';
}

// Function to update the map with marker and weather
function updateLocation(lat, lon) {
  if (currentMarker) {
    currentMarker.remove();
  }

  currentMarker = L.marker([lat, lon]).addTo(map);
  map.setView([lat, lon], 4.5);

  fetchWeatherData(lat, lon).then(data => {
    updateWeatherInfo(data);
  });
}

// Handle map click events
map.on('click', function(e) {
  const lat = e.latlng.lat;
  const lon = e.latlng.lng;
  updateLocation(lat, lon);
});

// Set initial location (India)
updateLocation(23.480175, 79.627513);

// Function For Reset Button To Remove All Content
document.getElementById('reset-btn').addEventListener('click', function() {
  // Reset map view
  map.setView([23.480175, 79.627513], 4.5);
  
  // Remove the marker if present
  if (currentMarker) {
    currentMarker.remove();
  }

  // Clear all weather information
  document.getElementById('city-name').innerText = '';
  document.getElementById('temperature').innerText = '';
  document.getElementById('humidity').innerText = '';
  document.getElementById('weather-description').innerText = '';
  document.getElementById('weather-name').innerText = '';
  
  // Hide the weather icon
  const weatherIcon = document.getElementById('weather-icon');
  weatherIcon.style.display = 'none';

  // Clear wind speed and hide the wind arrow
  document.getElementById('wind-speed').innerText = '';
  const windArrow = document.getElementById('wind-arrow');
  windArrow.style.display = 'none'; // This hides the wind arrow
});

// Add scale control to the map
L.control.scale().addTo(map);

// Create a function to update the coordinates in the div
function updateCoordinates(e) {
  var lat = e.latlng.lat.toFixed(5);
  var lng = e.latlng.lng.toFixed(5);
  document.getElementById('coords').innerHTML = `Coordinates: ${lat}, ${lng}`;
}

// Add a mousemove event listener to the map to display the coordinates when mouse move
map.on('mousemove', updateCoordinates);


