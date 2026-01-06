async function fetchWeather() {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=10.85&longitude=76.27&current_weather=true";

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log("Weather Data:", data);
    console.log("Temperature:", data.current_weather.temperature, "°C");
    console.log("Wind Speed:", data.current_weather.windspeed);
  } catch (error) {
    console.error("Error fetching weather data:", error);
  }
}

fetchWeather();
