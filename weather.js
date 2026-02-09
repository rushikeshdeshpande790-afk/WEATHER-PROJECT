const apiKey = "4d8fb5b93d4af21d66a2948710284366"; // OpenWeatherMap API key
const getWeatherBtn = document.getElementById("getWeather");
const locationInput = document.getElementById("location");

// Event listener for the Get Weather button
getWeatherBtn.addEventListener("click", getWeather);

// Allow pressing Enter to search
locationInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  const location = locationInput.value.trim();

  if (!location) {
    alert("Please enter a location");
    return;
  }

  try {
    // Fetch weather data from OpenWeatherMap API
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`
    );

    if (!response.ok) {
      if (response.status === 404) {
        alert("Location not found. Please try again.");
      } else {
        alert("Error fetching weather data. Please try again later.");
      }
      return;
    }

    const data = await response.json();

    // Extract weather information
    const cityName = data.name + ", " + data.sys.country;
    const temperature = data.main.temp;
    const description = data.weather[0].main;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;

    // Update HTML elements
    document.getElementById("cityName").textContent = cityName;
    document.getElementById(
      "temperature"
    ).textContent = `Temperature: ${temperature}°C`;
    document.getElementById(
      "description"
    ).textContent = `Weather: ${description}`;
    document.getElementById("humidity").textContent = `Humidity: ${humidity}%`;
    document.getElementById(
      "windSpeed"
    ).textContent = `Wind Speed: ${windSpeed} m/s`;
  } catch (error) {
    console.error("Error:", error);
    alert("An error occurred. Please check your internet connection.");
  }
}
