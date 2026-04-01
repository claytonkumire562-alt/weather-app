// WEATHER APP

const weatherform = document.querySelector(".weatherform");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");

const API_KEY = "a80259c3036e92856e62098066fd85d4";

weatherform.addEventListener("submit", async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            console.error(error);
            displayError(error.message || "City not found");
        }
    } else {
        displayError("Please enter a city name");
    }
});

async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.cod != 200) {
        throw new Error(data.message);
    }

    return data;
}

function displayWeatherInfo(data) {

    const {
        name: city,
        sys: { country },
        main: { temp, feels_like, humidity },
        weather: [{ description, id }]
    } = data;

    card.textContent = "";
    card.style.display = "grid";

    const cardContent = document.createElement("div");
    cardContent.classList.add("cardContent");

    const leftPanel = document.createElement("div");
    leftPanel.classList.add("cardLeft");

    const cityDisplay = document.createElement("h1");
    cityDisplay.textContent = `${city}, ${country}`;
    cityDisplay.classList.add("cityDisplay");

    const descDisplay = document.createElement("p");
    descDisplay.textContent = description;
    descDisplay.classList.add("descDisplay");

    const weatherEmoji = document.createElement("p");
    weatherEmoji.textContent = getWeatherEmoji(id);
    weatherEmoji.classList.add("weatherEmoji");

    leftPanel.appendChild(cityDisplay);
    leftPanel.appendChild(descDisplay);
    leftPanel.appendChild(weatherEmoji);

    const rightPanel = document.createElement("div");
    rightPanel.classList.add("cardRight");

    const tempDisplay = document.createElement("p");
    tempDisplay.textContent = `${temp.toFixed(1)}°C`;
    tempDisplay.classList.add("tempDisplay");

    const feelsDisplay = document.createElement("p");
    feelsDisplay.textContent = `Feels like ${feels_like.toFixed(1)}°C`;
    feelsDisplay.classList.add("feelsDisplay");

    const humidityDisplay = document.createElement("p");
    humidityDisplay.textContent = `Humidity: ${humidity}%`;
    humidityDisplay.classList.add("humidityDisplay");

    const detailsBox = document.createElement("div");
    detailsBox.classList.add("detailsBox");

    const createDetail = (label, value) => {
        const detail = document.createElement("div");
        detail.classList.add("detailItem");
        detail.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
        return detail;
    };

    detailsBox.appendChild(createDetail("Temperature", `${temp.toFixed(1)}°C`));
    detailsBox.appendChild(createDetail("Feels like", `${feels_like.toFixed(1)}°C`));
    detailsBox.appendChild(createDetail("Humidity", `${humidity}%`));
    detailsBox.appendChild(createDetail("Condition", description));

    rightPanel.appendChild(tempDisplay);
    rightPanel.appendChild(feelsDisplay);
    rightPanel.appendChild(humidityDisplay);
    rightPanel.appendChild(detailsBox);

    cardContent.appendChild(leftPanel);
    cardContent.appendChild(rightPanel);
    card.appendChild(cardContent);
}

function getWeatherEmoji(weatherId) {

    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case (weatherId >= 300 && weatherId < 400):
            return "🌦️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "❄️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800):
            return "☀️";
        case (weatherId >= 801 && weatherId < 810):
            return "☁️";
        default:
            return "❓";
    }
}

function displayError(message) {

    card.textContent = "";
    card.style.display = "flex";

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");

    card.appendChild(errorDisplay);
    }
