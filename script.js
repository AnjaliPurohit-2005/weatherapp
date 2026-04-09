async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const apiKey = "2a3b329664a0c2556368710b5b5a2bc3";

  const result = document.getElementById("weatherResult");

  
  if (!city) {
    result.innerHTML = "Please enter a city name!";
    return;
  }

  
  result.innerHTML = "Loading... ⏳";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Network error");
    }

    const data = await response.json();

    if (data.cod === 200) {
      result.innerHTML = `
        <h2>${data.name}</h2>
        <p>🌡️ Temperature: ${data.main.temp} °C</p>
        <p>🌤️ Weather: ${data.weather[0].main}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
      `;
    } else {
      result.innerHTML = "City not found!";
    }

  } catch (error) {
    console.error(error);
    result.innerHTML = "Something went wrong!";
  }
}