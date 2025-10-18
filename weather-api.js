// 🌤️ WEATHER API - Модуль для работы с погодными данными

// API ключ для OpenWeatherMap (бесплатный)
// Получите свой ключ на https://openweathermap.org/api
const API_KEY = '886a6ff1a2227388534b3f81864c05e9'; // Замените на ваш настоящий ключ
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Проверка наличия API ключа


// Моковые данные для демонстрации
function getMockWeatherData(city) {
    const weatherTypes = [
        { main: 'Clear', description: 'ясно', icon: '☀️', theme: 'sunny' },
        { main: 'Clouds', description: 'облачно', icon: '☁️', theme: 'cloudy' },
        { main: 'Rain', description: 'дождь', icon: '🌧️', theme: 'rainy' },
        { main: 'Snow', description: 'снег', icon: '❄️', theme: 'snowy' },
        { main: 'Thunderstorm', description: 'гроза', icon: '⛈️', theme: 'rainy' }
    ];
    
    const randomWeather = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
    // возвращаем моковые данные
    







}

// Поиск погоды по городу

    
    // Проверяем наличие API ключа
    if (!checkApiKey()) {
        console.log('🔄 Используем демо-данные, так как API ключ не настроен');
        return getMockWeatherData(city.trim());
    }
    
    try {
        console.log(`🌤️ Запрашиваем погоду для города: ${city}`);
        
        const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=ru`);
        
        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Неверный API ключ. Проверьте настройки.');
            } else if (response.status === 404) {
                throw new Error('Город не найден. Проверьте название города.');
            } else {
                throw new Error(`Ошибка API: ${response.status}`);
            }
        }
        
        const data = await response.json();
        console.log('✅ Получены реальные данные о погоде:', data);
        return formatRealWeatherData(data);
        
    } catch (error) {
        console.error('❌ Ошибка при получении данных:', error);
        
        // Если это ошибка API, показываем её пользователю
        if (error.message.includes('API') || error.message.includes('ключ')) {
            throw error;
        }
        
        // Для других ошибок используем демо-данные
        console.log('🔄 Используем демо-данные из-за ошибки API');
        return getMockWeatherData(city.trim());
    }
}

// Форматирование реальных данных о погоде
function formatRealWeatherData(data) {
    const weather = data.weather[0];
    
    // Определяем тему на основе типа погоды
    let theme = 'default';
    if (weather.main === 'Clear') theme = 'sunny';
    else if (weather.main === 'Clouds') theme = 'cloudy';
    else if (weather.main === 'Rain' || weather.main === 'Drizzle') theme = 'rainy';
    else if (weather.main === 'Snow') theme = 'snowy';
    else if (weather.main === 'Thunderstorm') theme = 'thunderstorm';
    
    // Определяем иконку
    let icon = '🌤️';
    if (weather.main === 'Clear') icon = '☀️';
    else if (weather.main === 'Clouds') icon = '☁️';
    else if (weather.main === 'Rain' || weather.main === 'Drizzle') icon = '🌧️';
    else if (weather.main === 'Snow') icon = '❄️';
    else if (weather.main === 'Thunderstorm') icon = '⛈️';
    
    return {
        name: data.name,
        main: {
            temp: Math.round(data.main.temp),
            humidity: data.main.humidity,
            pressure: data.main.pressure
        },
        wind: {
            speed: data.wind.speed
        },
        visibility: Math.round(data.visibility / 1000), // конвертируем в км
        weather: [{
            main: weather.main,
            description: weather.description,
            icon: icon,
            theme: theme
        }]
    };
}

// Поиск погоды по координатам
async function searchWeatherByCoordinates(lat, lon) {
    // Проверяем наличие API ключа
    if (!checkApiKey()) {
        console.log('🔄 Используем демо-данные, так как API ключ не настроен');
        return getMockWeatherData('Ваш город');
    }
    
    try {
        console.log(`🌍 Запрашиваем погоду для координат: ${lat}, ${lon}`);
        
        const response = await fetch(`${API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=ru`);
        
        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Неверный API ключ. Проверьте настройки.');
            } else {
                throw new Error(`Ошибка API: ${response.status}`);
            }
        }
        
        const data = await response.json();
        console.log('✅ Получены реальные данные о погоде по координатам:', data);
        return formatRealWeatherData(data);
        
    } catch (error) {
        console.error('❌ Ошибка при получении данных по координатам:', error);
        
        // Если это ошибка API, показываем её пользователю
        if (error.message.includes('API') || error.message.includes('ключ')) {
            throw error;
        }
        
        // Для других ошибок используем демо-данные
        console.log('🔄 Используем демо-данные из-за ошибки API');
        return getMockWeatherData('Ваш город');
    }
}

// Получение текущего местоположения









// Форматирование данных о погоде для отображения
function formatWeatherData(data) {
    return {
        city: data.name,
        temperature: Math.round(data.main.temp),
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        theme: data.weather[0].theme,
        windSpeed: data.wind.speed,
        humidity: data.main.humidity,
        visibility: data.visibility,
        pressure: data.main.pressure
    };
}

// Проверка статуса API
function getApiStatus() {
    if (!checkApiKey()) {
        return {
            status: 'demo',
            message: 'Используются демо-данные. Настройте API ключ для получения реальной погоды.',
            hasApiKey: false
        };
    }
    return {
        status: 'ready',
        message: 'API настроен. Получаем реальную погоду.',
        hasApiKey: true
    };
}

// Экспорт функций для использования в других модулях
window.WeatherAPI = {
    searchWeatherByCity,
    searchWeatherByCoordinates,
    getCurrentLocation,
    formatWeatherData,
    getApiStatus,
    checkApiKey
};
