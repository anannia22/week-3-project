async function getWeatherData(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return data.current_weather;
  } catch (error) {
    console.error("Failed to fetch weather:", error);
  }
}

// Usage
getWeatherData(10.85, 76.27).then(weather => {
  console.log("Clean Data:", weather);
});
