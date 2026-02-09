# 🌍 Real-Time Weather & Interactive Map App

A powerful web application that displays **real-time weather data** on an **interactive world map**, built using:

- Leaflet.js (interactive maps)
- OpenWeatherMap API (live weather)
- HTML, CSS, and Vanilla JavaScript

Users can click anywhere on the map to instantly view weather details including temperature, humidity, wind direction, weather icons, and more.

---

## 🚀 Features
- 🗺️ Interactive map powered by Leaflet.js  
- 🌦️ Real-time weather data from OpenWeatherMap  
- 📍 Click map locations to fetch weather  
- 🔄 Reset map button  
- 📡 Displays:
  - City name
  - Temperature
  - Humidity
  - Weather description
  - Weather type + icon
  - Wind speed
  - Wind direction (arrow rotates)
- 🖥️ Live coordinates as mouse moves  
- 📱 Fully responsive UI  

---

## 🛠️ Tech Stack
- **HTML5**
- **CSS3**
- **JavaScript (Vanilla)**
- **Leaflet.js**
- **OpenWeatherMap API**

---

## 📂 Project Structure
```
Weather-Map-App/
│── index.html
│── styles.css
│── app.js
└── images/
      └── arrow.png
```

---

## ⚙️ How It Works

### 1️⃣ Map Initialization
Map is initialized at a default location:

```
const map = L.map('map').setView([23.480175, 79.627513], 8);
```

### 2️⃣ Click to Get Weather
Click anywhere on the map to fetch weather details:

```
map.on('click', function(e) {
  updateLocation(e.latlng.lat, e.latlng.lng);
});
```

### 3️⃣ Fetch Weather Data
Weather API request is made using:

```
https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}&units=metric
```

### 4️⃣ Update Weather Panel
UI updates dynamically:
- Temperature
- Humidity
- Weather icon
- Wind speed
- Wind direction

### 5️⃣ Reset Button
Resets map location and clears displayed weather.

### 6️⃣ Live Coordinates
Coordinates update as the mouse moves on the map.

---

## ▶️ How to Run the Project
1. Download or extract the project  
2. Open **index.html** in any browser  
3. Click anywhere on the map to view real-time weather  

**Internet connection required** for map tiles and API requests.

---

## 📌 Learning Outcomes
- Using Leaflet.js  
- Fetching API data  
- DOM manipulation  
- Handling map events  
- Dynamic UI updates  

---

## 📌 Future Enhancements
- Auto-detect user location  
- Hourly & weekly forecast  
- Dark mode option  
- Save favorite locations  
- Custom map layers  

---

## 📄 License
MIT License — free to use and modify.

---

## 👤 Author
**Debashis Patra**
