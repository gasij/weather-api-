// 🌤️ MAIN - Основная логика погодного приложения

// Переменные для работы с погодой
let currentWeather = null;
let currentTheme = 'default';

// Инициализация при загрузке страницы
window.addEventListener('load', function() {
    // Инициализируем все модули
    initializeApp();
});

// Инициализация приложения
function initializeApp() {
    // Создаем фоновые элементы
    Animations.createWeatherBackgrounds();
    
    // Устанавливаем текущую дату
    updateDate();
    
    // Проверяем статус API
    const apiStatus = WeatherAPI.getApiStatus();
    updateApiStatusIndicator(apiStatus);
    
    if (apiStatus.hasApiKey) {
        showStatus('Добро пожаловать! Введите название города 🌤️');
    } else {
        showStatus('⚠️ Демо-режим: настройте API ключ для реальной погоды');
    }
    
    // Анимация появления
    Animations.animatePageLoad();
    
    // Добавляем обработчики событий
    addEventListeners();
    
    // Добавляем CSS для анимаций
    Animations.addAnimationStyles();
    
    // Показываем подсказки
    setTimeout(() => {
        if (apiStatus.hasApiKey) {
            showStatus('💡 Попробуйте ввести "Москва" или "London"');
        } else {
            showStatus('🔧 Откройте weather-api.js и настройте API_KEY');
        }
    }, 3000);
}

// Добавление обработчиков событий
function addEventListeners() {
    // Обработчик для Enter в поле ввода
    document.getElementById('cityInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchWeather();
        }
    });
}

// Обновление даты
function updateDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString('ru-RU', options);
    document.getElementById('currentDate').textContent = dateString;
}

// Поиск погоды по городу
async function searchWeather() {
    const cityInput = document.getElementById('cityInput');
    const city = cityInput.value.trim();
    
    if (!city) {
        showStatus('Пожалуйста, введите название города! 🏙️');
        Sounds.playErrorMelody();
        return;
    }
    
    showStatus('Ищем погоду... 🔍');
    Sounds.playSearchMelody();
    
    try {
        const weatherData = await WeatherAPI.searchWeatherByCity(city);
        const formattedData = WeatherAPI.formatWeatherData(weatherData);
        displayWeather(formattedData);
        showStatus(`Погода для ${city} найдена! ✨`);
        Sounds.playSuccessMelody();
    } catch (error) {
        showStatus('Ошибка при получении данных о погоде! 😔');
        Sounds.playErrorMelody();
    }
}

// Получение текущего местоположения
async function getCurrentLocation() {
    try {
        showStatus('Определяем ваше местоположение... 📍');
        Sounds.playLocationMelody();
        
        const position = await WeatherAPI.getCurrentLocation();
        const weatherData = await WeatherAPI.searchWeatherByCoordinates(position.lat, position.lon);
        const formattedData = WeatherAPI.formatWeatherData(weatherData);
        
        displayWeather(formattedData);
        showStatus('Погода для вашего местоположения найдена! 🌍');
        Sounds.playSuccessMelody();
    } catch (error) {
        showStatus('Не удалось определить местоположение! 📍');
        Sounds.playErrorMelody();
    }
}

// Отображение данных о погоде
function displayWeather(data) {
    currentWeather = data;
    
    // Обновляем название города
    document.getElementById('cityName').textContent = data.city;
    
    // Обновляем температуру
    document.getElementById('temperature').textContent = data.temperature;
    
    // Обновляем описание погоды
    document.getElementById('weatherDescription').textContent = data.description;
    document.getElementById('weatherIcon').textContent = data.icon;
    
    // Обновляем детали
    document.getElementById('windSpeed').textContent = `${data.windSpeed} м/с`;
    document.getElementById('humidity').textContent = `${data.humidity}%`;
    document.getElementById('visibility').textContent = `${data.visibility} км`;
    
    // Применяем тему в зависимости от погоды
    Animations.applyWeatherTheme(data.theme);
    
    // Добавляем анимацию карточки
    Animations.animateWeatherCard();
}


// Показ статуса
function showStatus(message) {
    Animations.animateStatus(message);
}

// Обновление индикатора статуса API
function updateApiStatusIndicator(apiStatus) {
    const statusElement = document.getElementById('apiStatus');
    const iconElement = document.getElementById('apiStatusIcon');
    const textElement = document.getElementById('apiStatusText');
    
    // Удаляем предыдущие классы
    statusElement.classList.remove('demo', 'ready', 'error');
    
    if (apiStatus.hasApiKey) {
        statusElement.classList.add('ready');
        iconElement.textContent = '✅';
        textElement.textContent = 'weatherapi';
    } else {
        statusElement.classList.add('demo');
        iconElement.textContent = '⚠️';
        textElement.textContent = 'Демо-режим - настройте API ключ для реальной погоды';
    }
}

// Экспорт функций для использования в HTML
window.searchWeather = searchWeather;
window.getCurrentLocation = getCurrentLocation;
