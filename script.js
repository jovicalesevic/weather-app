// Zamenite YOUR_API_KEY sa vašim OpenWeatherMap API ključem
// Besplatno: https://home.openweathermap.org/api_keys
const API_KEY = '79780fde196ffc4ae9ff14c72a1e8e84';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');
const errorMessage = document.getElementById('errorMessage');
const cityNameEl = document.getElementById('cityName');
const weatherIconEl = document.getElementById('weatherIcon');
const temperatureEl = document.getElementById('temperature');
const conditionEl = document.getElementById('condition');

searchBtn.addEventListener('click', fetchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchWeather();
});

async function fetchWeather() {
    const city = cityInput.value.trim();
    
    if (!city) return;

    searchBtn.disabled = true;
    searchBtn.textContent = 'Učitavanje...';
    hideMessages();

    try {
        const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=sr`;
        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok || data.cod === '404' || data.cod === 404) {
            showError();
            return;
        }

        displayWeather(data);
    } catch (err) {
        showError();
    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = 'Prikaži vreme';
        cityInput.value = '';
        cityInput.focus();
    }
}

function displayWeather(data) {
    const temp = Math.round(data.main.temp);
    const condition = data.weather[0].description;
    const icon = data.weather[0].icon;
    const name = data.name;

    cityNameEl.textContent = name;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    weatherIconEl.alt = condition;
    temperatureEl.textContent = `${temp}°C`;
    conditionEl.textContent = condition;

    errorMessage.classList.add('hidden');
    weatherResult.classList.remove('hidden');
}

function showError() {
    weatherResult.classList.add('hidden');
    errorMessage.classList.remove('hidden');
}

function hideMessages() {
    weatherResult.classList.add('hidden');
    errorMessage.classList.add('hidden');
}
