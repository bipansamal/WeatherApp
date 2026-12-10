
var weatherApi = "/weather";

const weatherForm = document.querySelector("form");
const search = document.querySelector("input");

const weatherIcon = document.querySelector(".weatherIcon i");
const weatherCondition = document.querySelector(".weatherCondition");
const tempElement = document.querySelector(".temperature span");
const locationElement = document.querySelector(".place");
const dateElement = document.querySelector(".date");

// Display date
const currentDate = new Date();
const monthName = currentDate.toLocaleString("en-US", {
    month: "long"
});

dateElement.textContent =
    currentDate.getDate() + ", " + monthName;

// Search weather
weatherForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const city = search.value.trim();

    if (!city) {
        locationElement.textContent = "Please enter a city name.";
        return;
    }

    locationElement.textContent = "Loading...";
    weatherIcon.className = "";
    tempElement.textContent = "";
    weatherCondition.textContent = "";

    showData(city);
});

// Get current location
if ("geolocation" in navigator) {

    locationElement.textContent = "Detecting location...";

    navigator.geolocation.getCurrentPosition(
        async (position) => {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const apiUrl =
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;

            try {
                const response = await fetch(apiUrl);
                const data = await response.json();

                const address = data.address || {};

                const city =
                    address.city ||
                    address.town ||
                    address.village ||
                    address.municipality ||
                    address.county;

                if (city) {
                    showData(city);
                } else {
                    locationElement.textContent = "City not found.";
                }

            } catch (error) {
                console.error(error);
                locationElement.textContent = "Unable to detect location.";
            }
        },

        (error) => {
            console.log(error.message);
            locationElement.textContent = "Search for a city.";
        }
    );

} else {
    locationElement.textContent = "Search for a city.";
}

// Display weather
function showData(city) {

    getWeatherData(city, (result) => {

        console.log("Weather data:", result);

        if (result && Number(result.cod) === 200) {

            const condition = result.weather[0].main.toLowerCase();

            // Weather icons
            if (condition === "rain" || condition === "drizzle") {
                weatherIcon.className = "wi wi-day-rain";
            } else if (condition === "clouds") {
                weatherIcon.className = "wi wi-day-cloudy";
            } else if (condition === "clear") {
                weatherIcon.className = "wi wi-day-sunny";
            } else if (condition === "snow") {
                weatherIcon.className = "wi wi-day-snow";
            } else if (condition === "mist" || condition === "fog" || condition === "haze") {
                weatherIcon.className = "wi wi-day-fog";
            } else if (condition === "thunderstorm") {
                weatherIcon.className = "wi wi-day-thunderstorm";
            } else {
                weatherIcon.className = "wi wi-day-cloudy";
            }

            // City
            locationElement.textContent = result.name;

            // Temperature (already Celsius)
            tempElement.textContent =
                Number(result.main.temp).toFixed(1) + "°C";

            // Weather condition
            weatherCondition.textContent =
                result.weather[0].description.toUpperCase();

        } else {

            weatherIcon.className = "";
            tempElement.textContent = "";
            weatherCondition.textContent = "";

            locationElement.textContent =
                result?.message || "City not found.";
        }
    });
}

// Fetch weather data
async function getWeatherData(city, callback) {

    try {
        const locationApi =
            weatherApi + "?address=" + encodeURIComponent(city);

        const response = await fetch(locationApi);
        const data = await response.json();

        callback(data);

    } catch (error) {

        console.error("Weather API error:", error);

        locationElement.textContent =
            "Unable to fetch weather data.";
    }
}
