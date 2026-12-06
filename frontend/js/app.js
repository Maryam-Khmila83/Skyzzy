
// =====================================
// SKYZZY — SCRAPBOOK FRONTEND
// =====================================

// 1. Select HTML elements
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const statusMessage = document.getElementById("status-message");
const weatherResults = document.getElementById("weather-results");

const mascotImage = document.getElementById("mascot-image");
const polaroidName = document.getElementById("polaroid-name");
const moodLabel = document.getElementById("mood-label");
const tryAnotherCity = document.getElementById("try-another-city");

// 2. n8n webhook address
//  const API_URL = "https://same-experts-dns-seasons.trycloudflare.com/webhook-test/weather-mood";

const API_URL = "http://127.0.0.1:8001/webhook-test/weather-mood";
// 3. Listen for user actions
searchButton.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        getWeather();
    }
});

tryAnotherCity.addEventListener("click", () => {
    cityInput.value = "";
    cityInput.focus();
    weatherResults.classList.add("hidden");
    statusMessage.textContent = "New city, new victim. Who's next? 👀";
});

// 4. Main weather function
async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) {
        statusMessage.textContent = "CITY FIRST. CHAOS SECOND. 🙄";
        cityInput.focus();
        return;
    }

    statusMessage.textContent =
        "Interrogating the atmosphere... 🔎☁️";

    searchButton.disabled = true;
    weatherResults.classList.add("hidden");

    try {

        // Send city to n8n
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ city: city })
        });

        if (!response.ok) {
            throw new Error("Weather request failed.");
        }

        // Receive weather + AI character data
        const data = await response.json();

        // Display the result
        displayWeather(data);

        statusMessage.textContent =
            "THE SKY HAS BEEN EXPOSED. HERE'S THE DRAMA. 😎";

    } catch (error) {

        console.error("Skyzzy error:", error);

        statusMessage.textContent =
            "Skyzzy lost signal. Even clouds need boundaries. 💀";

    } finally {

        searchButton.disabled = false;

    }
}


// =====================================
// 5. SELECT MASCOT BASED ON WEATHER
// =====================================

function getMascotType(weatherCode) {

    const code = Number(weatherCode);

    if (code === 0) {
        return "sunny";
    }

    if ([1, 2, 3, 45, 48].includes(code)) {
        return "cloudy";
    }

    if (
        (code >= 51 && code <= 67) ||
        (code >= 80 && code <= 82)
    ) {
        return "rainy";
    }

    if (
        (code >= 71 && code <= 77) ||
        [85, 86].includes(code)
    ) {
        return "snowy";
    }

    if ([95, 96, 99].includes(code)) {
        return "stormy";
    }

    return "cloudy";
}


// =====================================
// 6. WEATHER ICON
// =====================================

function getWeatherIcon(code) {

    code = Number(code);

    if (code === 0) return "☀️";
    if (code === 1) return "🌤️";
    if (code === 2) return "⛅";
    if (code === 3) return "☁️";
    if ([45, 48].includes(code)) return "🌫️";
    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if ([85, 86].includes(code)) return "🌨️";
    if (code >= 95) return "⛈️";

    return "☁️";
}


// =====================================
// 7. HELPER TO CREATE HTML ELEMENTS
// =====================================

function addText(parent, tag, text, className = "") {

    const element = document.createElement(tag);

    element.textContent = text ?? "";

    if (className) {
        element.className = className;
    }

    parent.appendChild(element);

    return element;
}


// =====================================
// 8. DISPLAY WEATHER + CHARACTER
// =====================================

function displayWeather(data) {

    const weatherOverview = document.getElementById("weather-overview");
    const characterContent = document.getElementById("character-content");

    // Clear previous results
    weatherOverview.replaceChildren();
    characterContent.replaceChildren();

    // Choose the correct mascot
    const mascotType = getMascotType(data.weatherCode);

    // Update the polaroid image
    mascotImage.src = `/icons/mascot/${mascotType}.png`;
    mascotImage.alt = `${mascotType} Skyzzy mascot`;

    // Update the polaroid name
    polaroidName.textContent = data.character_name || "Skyzzy";

    // Update mood sticker
    moodLabel.textContent =
        (data.moodCategory || mascotType).toUpperCase();


    // ==================================
    // WEATHER REPORT
    // ==================================

    const weatherHeader = document.createElement("div");
    weatherHeader.className = "weather-header";

    addText(
        weatherHeader,
        "h2",
        data.city,
        "weather-location"
    );

    addText(
        weatherHeader,
        "span",
        "● LIVE",
        "live-sticker"
    );

    weatherOverview.appendChild(weatherHeader);


    // Temperature + weather condition
    const weatherMain = document.createElement("div");
    weatherMain.className = "weather-main";

    const temperature = document.createElement("div");
    temperature.className = "temperature-group";

    addText(
        temperature,
        "span",
        "🌡️",
        "temperature-icon"
    );

    addText(
        temperature,
        "strong",
        `${data.temperature}°C`,
        "temperature"
    );

    weatherMain.appendChild(temperature);

    const condition = document.createElement("div");
    condition.className = "condition-group";

    addText(
        condition,
        "span",
        getWeatherIcon(data.weatherCode),
        "condition-icon"
    );

    addText(
        condition,
        "span",
        data.weatherCondition,
        "condition-name"
    );

    weatherMain.appendChild(condition);

    weatherOverview.appendChild(weatherMain);


    addText(
        weatherOverview,
        "p",
        `Feels like ${data.feelsLike}°C`,
        "feels-like"
    );


    // Weather statistics
    const stats = document.createElement("div");
    stats.className = "weather-stats";

    const details = [
        ["💧", "HUMIDITY", `${data.humidity}%`],
        ["💨", "WIND SPEED", `${data.windSpeed} km/h`]
    ];

    details.forEach(([icon, label, value]) => {

        const stat = document.createElement("div");
        stat.className = "weather-stat";

        addText(stat, "span", icon, "stat-icon");
        addText(stat, "span", label, "stat-label");
        addText(stat, "strong", value, "stat-value");

        stats.appendChild(stat);

    });

    weatherOverview.appendChild(stats);


    // ==================================
    // CHARACTER PERSONALITY
    // ==================================

    addText(
        characterContent,
        "span",
        "✦ THE SKY'S PERSONALITY ✦",
        "character-label"
    );

    addText(
        characterContent,
        "p",
        data.personality,
        "character-personality"
    );


    // Character quote
    const quote = addText(
        characterContent,
        "blockquote",
        `“${data.quote}”`,
        "character-quote"
    );


    // Character emojis
    addText(
        characterContent,
        "div",
        (data.emojis || []).join(" "),
        "character-emojis"
    );


    // Reveal results
    weatherResults.classList.remove("hidden");

}

// =====================================
// DAY / NIGHT THEME
// =====================================

const themeToggle = document.getElementById("theme-toggle");

// Restore the saved theme
const savedTheme = localStorage.getItem("skyzzy-theme");

if (savedTheme === "night") {
    document.body.classList.add("night-theme");
    themeToggle.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Switch to day theme");
}

// Switch themes when clicked
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("night-theme");

    const isNight = document.body.classList.contains("night-theme");

    themeToggle.textContent = isNight ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isNight ? "Switch to day theme" : "Switch to night theme"
    );

    localStorage.setItem(
        "skyzzy-theme",
        isNight ? "night" : "day"
    );

});


// Register Skyzzy's Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then((registration) => {
                console.log("Skyzzy Service Worker registered!", registration);
            })
            .catch((error) => {
                console.error("Service Worker registration failed:", error);
            });
    });
}
