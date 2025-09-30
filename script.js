const apiKey = "0956224468353be6e45da802489eb90c"; // 🔑 Your OpenWeatherMap API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");
const forecastContainer = document.getElementById("forecast");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
    fetchForecast(city);
  }
});

function fetchWeather(city) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod === 200 || data.cod === "200") {
        displayWeather(data);
      } else {
        weatherInfo.innerHTML = `<p>⚠️ City not found!</p>`;
        forecastContainer.innerHTML = "";
      }
    })
    .catch(() => {
      weatherInfo.innerHTML = `<p>❌ Error fetching weather data.</p>`;
      forecastContainer.innerHTML = "";
    });
}

function fetchForecast(city) {
  fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod === "200" || data.cod === 200) {
        displayForecast(data.list);
      } else {
        forecastContainer.innerHTML = `<p>⚠️ No forecast available.</p>`;
      }
    })
    .catch(() => {
      forecastContainer.innerHTML = `<p>❌ Error fetching forecast.</p>`;
    });
}

function displayWeather(data) {
  weatherInfo.innerHTML = `
    <h3>📍 ${data.name}, ${data.sys.country}</h3>
    <p>🌡 Temp: <strong>${data.main.temp}°C</strong></p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>💨 Wind: ${data.wind.speed} m/s</p>
    <p>☁️ Condition: ${data.weather[0].description}</p>
  `;
}

function displayForecast(list) {
  forecastContainer.innerHTML = "";
  const daily = list.filter(item => item.dt_txt.includes("12:00:00")); // one forecast per day

  daily.forEach(day => {
    const date = new Date(day.dt_txt).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    });
    const card = document.createElement("div");
    card.className = "forecast-card";
    card.innerHTML = `
      <h4>${date}</h4>
      <p>🌡 ${day.main.temp}°C</p>
      <p>${day.weather[0].description}</p>
    `;
    forecastContainer.appendChild(card);
  });
}
