const inputbox = document.querySelector('.search-bar input');
const searchBtn = document.querySelector('.search-bar button');
const weatherIcon = document.querySelector('.weather-icon');
const weather = document.querySelector('.weather');
const errorMessage = document.querySelector('.error');
const temp = document.querySelector('.temp');
const cityName = document.querySelector('.city');
const humidity = document.querySelector('.humidity');
const wind = document.querySelector('.wind');

const apiKey = '6b7dcfc8a17f54dcb70329a696b4e53a';

async function checkWeather(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error('Ciudad no encontrada');
        }

        const data = await response.json();

        weather.style.display = 'block';
        errorMessage.classList.remove('show');

        cityName.textContent = data.name;
        temp.textContent = `${Math.round(data.main.temp)}°C`;
        humidity.textContent = `${data.main.humidity}%`;
        wind.textContent = `${Math.round(data.wind.speed)} km/h`;

        const iconCode = data.weather[0].icon;
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIcon.alt = data.weather[0].description;
    } catch (error) {
        weather.style.display = 'none';
        errorMessage.textContent = 'Ciudad no encontrada';
        errorMessage.classList.add('show');
        console.error(error);
    }
}

searchBtn.addEventListener('click', () => {
    const city = inputbox.value.trim();

    if (city) {
        checkWeather(city);
    }
});

inputbox.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        const city = inputbox.value.trim();

        if (city) {
            checkWeather(city);
        }
    }
});



