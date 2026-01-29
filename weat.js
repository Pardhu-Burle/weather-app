// https://api.openweathermap.org/data/2.5/weather?q=London&appid={API key}

const searchInputTextField = document.getElementById("search-txt");
const searchBtn = document.getElementById("search-btn");
const card = document.querySelector(".card");

const API_KEY = "9c554f7fe5aa70918ea522d53242ae08";
const baseUrl = "https://api.openweathermap.org/data/2.5/weather";

// 🔹 Fetch & populate weather data
function getAndPopulaterWeatherData(cityName) {

    if (cityName === "") {
        card.innerHTML = `
            <div class="weather-content">
                <p>Please enter a city name</p>
            </div>
        `;
        return;
    }

    const url = `${baseUrl}?q=${cityName}&appid=${API_KEY}&units=metric`;
    console.log(url);

    fetch(url)
        .then(res => {
            if (!res.ok) {
                throw new Error("City not found");
            }
            return res.json();
        })
        .then(data => {
            card.innerHTML = `
                <div class="weather-content">
                    <h2>${data.name}</h2>
                    <p>🌡 Temperature: ${data.main.temp} °C</p>
                    <p>🌥 Weather: ${data.weather[0].description}</p>
                    <p>💧 Humidity: ${data.main.humidity}%</p>
                    <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
                </div>
            `;
        })
        .catch(err => {
            card.innerHTML = `
                <div class="weather-content">
                    <p>${err.message}</p>
                </div>
            `;
        });
}

// 🔹 Button click event
searchBtn.addEventListener("click", () => {
    const cityName = searchInputTextField.value.trim();
    getAndPopulaterWeatherData(cityName);
});

// 🔹 Enter key support
searchInputTextField.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getAndPopulaterWeatherData(searchInputTextField.value.trim());
    }
});
