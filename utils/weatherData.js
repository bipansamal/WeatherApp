
const request = require("request");
const { SECRET_KEY } = require("../config/secret");

const openWeatherMap = {
    BASE_URL: "https://api.openweathermap.org/data/2.5/weather",
    SECRET_KEY
};

const weatherData = (address, callback) => {

    const url = openWeatherMap.BASE_URL +
        "?q=" + encodeURIComponent(address) +
        "&appid=" + openWeatherMap.SECRET_KEY +
        "&units=metric";

    request({ url, json: true }, (error, response) => {

        if (error) {
            return callback(true, "Unable to fetch weather data.");
        }

        if (!response || !response.body) {
            return callback(true, "No response from weather service.");
        }

        if (Number(response.body.cod) !== 200) {
            return callback(true, response.body.message);
        }

        callback(false, response.body);
    });
};

module.exports = weatherData;