const apiKey = "f7c9d57cac4654b02cc479f65ffc2c1c";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherContainer = document.getElementById("weatherContainer");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getCoordinates(city);
  }
});

async function getCoordinates(city) {
  try {
    const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;
    const res = await fetch(geoUrl);
    const data = await res.json();

    if (data.length > 0) {
      const { lat, lon } = data[0];
      getWeather(lat, lon, city);
    } else {
      weatherContainer.innerHTML = `<p>❌ City not found. Try again!</p>`;
    }
  } catch (error) {
    weatherContainer.innerHTML = `<p>⚠️ Network error. Check your internet connection.</p>`;
  }
}

async function getWeather(lat, lon, city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    if (!data.list) {
      weatherContainer.innerHTML = `<p>⚠️ Weather data unavailable. Try again later.</p>`;
      return;
    }

    const dailyData = {};
    data.list.forEach(item => {
      const date = new Date(item.dt_txt).toLocaleDateString('en-US', { weekday: 'long' });
      if (!dailyData[date]) {
        dailyData[date] = item;
      }
    });

    weatherContainer.innerHTML = `<h2>${city}</h2>`;
    Object.keys(dailyData).slice(0, 7).forEach(day => {
      const item = dailyData[day];
      const temp = Math.round(item.main.temp);
      const icon = item.weather[0].icon;
      weatherContainer.innerHTML += `
        <div class="day">
          <h3>${day}</h3>
          <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="">
          <p class="temp">${temp}°C</p>
          <p>${item.weather[0].description}</p>
        </div>
      `;
    });
  } catch (error) {
    weatherContainer.innerHTML = `<p>⚠️ Error fetching weather data.</p>`;
  }
}
