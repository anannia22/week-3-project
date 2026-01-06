async function getWeather() {
  const city = document.getElementById("city").value;
  const resultDiv = document.getElementById("result");

  resultDiv.textContent = "Loading...";

  if (!city) {
    resultDiv.textContent = "❌ Please enter a city name.";
    return;
  }

  try {
    // 1️⃣ Get latitude & longitude from city name
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
    const geoResponse = await fetch(geoUrl);

    if (!geoResponse.ok) {
      throw new Error("City not found");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results) {
      throw new Error("Invalid city name");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2️⃣ Fetch weather using lat & lon
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error("Weather data not available");
    }

    const weatherData = await weatherResponse.json();
    const weather = weatherData.current_weather;

    // 3️⃣ Display result
    resultDiv.innerHTML = `
      📍 <strong>${name}, ${country}</strong><br/>
      🌡️ Temperature: <strong>${weather.temperature}°C</strong><br/>
      💨 Wind Speed: <strong>${weather.windspeed} km/h</strong><br/>
      🔢 Weather Code: <strong>${weather.weathercode}</strong>
    `;

  } catch (error) {
    resultDiv.textContent = `❌ ${error.message}`;
  }
}
