const apiKey = "ce78605940714f3baf1184808263007";

// Search button
document.getElementById("searchBtn").addEventListener("click", () => {
    const city = document.getElementById("cityInput").value.trim();

    if (city !== "") {
        fetchWeather(city);
    }
});

// Fetch weather function
function fetchWeather(city) {
    const weatherUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5&aqi=no&alerts=no`;

    fetch(weatherUrl)
        .then(response => response.json())
        .then(data => {

            // If city is not found
            if (data.error) {
                document.getElementById("weatherInfo").innerHTML =
                    `<p>${data.error.message}</p>`;
                return;
            }

            const weatherInfo = document.getElementById("weatherInfo");
            const { location, current, forecast } = data;

            // Create forecast cards
            const forecastHTML = forecast.forecastday.map(day => {

                const date = new Date(day.date).toLocaleDateString("en-US", {
                    weekday: "short"
                });

                return `
                    <div class="forecast-card">
                        <div>${date}</div>
                        <img src="https:${day.day.condition.icon}" alt="Weather Icon">
                        <div>${day.day.maxtemp_c}°C</div>
                    </div>
                `;
            }).join("");

            weatherInfo.innerHTML = `
                <h2>${location.name}, ${location.country}</h2>

                <div>${new Date(location.localtime).toDateString()}</div>

                <img src="https:${current.condition.icon}" alt="Weather">

                <div class="temperature">
                    ${current.temp_c}°C
                </div>

                <div class="condition">
                    ${current.condition.text}
                </div>

                <div class="details">

                    <div>
                        <div>💧 Humidity</div>
                        <div>${current.humidity}%</div>
                    </div>

                    <div>
                        <div>🌬 Wind</div>
                        <div>${current.wind_kph} km/h</div>
                    </div>

                </div>

                <div class="forecast">
                    ${forecastHTML}
                </div>
            `;
        })
        .catch(error => {
            console.error(error);

            document.getElementById("weatherInfo").innerHTML =
                "<p>Something went wrong. Please try again.</p>";
        });
}

// Load default city
window.addEventListener("DOMContentLoaded", () => {
    fetchWeather("Indore");
});