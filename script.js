const toggleBtn = document.getElementById("toggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  const isDark = body.classList.contains("dark");

  toggleBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});


const apiKey = "049aa9f84e8ca037eface2610e934a00";

document.getElementById("submit").addEventListener("click", async () => {
  const input = document.getElementById("input").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  if (!input) {
    resultDiv.textContent = "Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(input)}&appid=${apiKey}&units=imperial`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    const { name, sys, main, weather, wind } = data;

    resultDiv.innerHTML = `
      <h3>${name}, ${sys.country}</h3>
      <p>🌡 Temperature: ${main.temp}°C</p>
      <p>🌥 Condition: ${weather[0].description}</p>
      <p>💨 Wind Speed: ${wind.speed} m/s</p>
    `;
  } catch (err) {
    console.error(err);
    resultDiv.textContent = "Error fetching weather data. Check city name or API key.";
  }
});
