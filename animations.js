// ✨ ANIMATIONS - Модуль для анимаций и визуальных эффектов

// Анимация загрузки страницы
function animatePageLoad() {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        container.style.transition = 'all 1s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
}

// Анимация погодной карточки
function animateWeatherCard() {
    const weatherCard = document.getElementById('weatherCard');
    
    weatherCard.style.transform = 'scale(0.95)';
    weatherCard.style.opacity = '0.8';
    
    setTimeout(() => {
        weatherCard.style.transform = 'scale(1)';
        weatherCard.style.opacity = '1';
        weatherCard.style.transition = 'all 0.5s ease';
    }, 100);
}

// Применение погодной темы
function applyWeatherTheme(theme) {
    const weatherCard = document.getElementById('weatherCard');
    
    // Удаляем предыдущие темы
    weatherCard.classList.remove('sunny', 'rainy', 'cloudy', 'snowy');
    
    // Добавляем новую тему
    if (theme) {
        weatherCard.classList.add(theme);
    }
    
    // Обновляем фоновое изображение
    updateWeatherBackground(theme);
    
    // Добавляем погодные эффекты
    addWeatherEffects(theme);
}

// Обновление фонового изображения
function updateWeatherBackground(theme) {
    // Удаляем все активные фоны
    document.querySelectorAll('.weather-background').forEach(bg => {
        bg.classList.remove('active');
    });
    
    // Добавляем новый фон
    const background = document.querySelector(`.weather-background.${theme}`);
    if (background) {
        background.classList.add('active');
    }
    
    // Обновляем основной фон body
    updateBodyBackground(theme);
}

// Обновление фона body
function updateBodyBackground(theme) {
    const backgrounds = {
        'sunny': 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)',
        'cloudy': 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
        'rainy': 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
        'snowy': 'linear-gradient(135deg, #e0f2fe 0%, #b3e5fc 100%)',
        'thunderstorm': 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)'
    };
    
    const background = backgrounds[theme] || 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)';
    document.body.style.background = background;
}

// Добавление погодных эффектов
function addWeatherEffects(theme) {
    // Удаляем предыдущие эффекты
    document.querySelectorAll('.rain-effect, .snow-effect').forEach(el => el.remove());
    
    if (theme === 'rainy') {
        addRainEffect();
    } else if (theme === 'snowy') {
        addSnowEffect();
    }
}

// Эффект дождя
function addRainEffect() {
    const rainEffect = document.createElement('div');
    rainEffect.className = 'rain-effect';
    document.body.appendChild(rainEffect);
    
    setTimeout(() => {
        rainEffect.remove();
    }, 3000);
}

// Эффект снега
function addSnowEffect() {
    const snowEffect = document.createElement('div');
    snowEffect.className = 'snow-effect';
    document.body.appendChild(snowEffect);
    
    setTimeout(() => {
        snowEffect.remove();
    }, 3000);
}

// Добавление солнечных лучей
function addSunbeams() {
    for (let i = 0; i < 8; i++) {
        const beam = document.createElement('div');
        beam.style.position = 'fixed';
        beam.style.width = '2px';
        beam.style.height = '100px';
        beam.style.background = 'linear-gradient(to bottom, rgba(255,255,0,0.8), transparent)';
        beam.style.left = Math.random() * window.innerWidth + 'px';
        beam.style.top = '0';
        beam.style.transform = `rotate(${Math.random() * 60 - 30}deg)`;
        beam.style.pointerEvents = 'none';
        beam.style.zIndex = '1000';
        beam.style.animation = 'shine 2s ease-in-out infinite';
        
        document.body.appendChild(beam);
        
        setTimeout(() => {
            beam.remove();
        }, 2000);
    }
}

// Добавление облаков
function addClouds() {
    for (let i = 0; i < 5; i++) {
        const cloud = document.createElement('div');
        cloud.textContent = '☁️';
        cloud.style.position = 'fixed';
        cloud.style.fontSize = '30px';
        cloud.style.left = Math.random() * window.innerWidth + 'px';
        cloud.style.top = Math.random() * 200 + 'px';
        cloud.style.pointerEvents = 'none';
        cloud.style.zIndex = '1000';
        cloud.style.animation = 'float 4s ease-in-out infinite';
        
        document.body.appendChild(cloud);
        
        setTimeout(() => {
            cloud.remove();
        }, 4000);
    }
}

// Добавление молнии
function addLightning() {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            document.body.style.background = 'white';
            setTimeout(() => {
                document.body.style.background = 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)';
            }, 100);
        }, i * 500);
    }
}

// Анимация статуса
function animateStatus(message) {
    const statusArea = document.getElementById('status');
    statusArea.textContent = message;
    
    // Анимация появления
    statusArea.style.transform = 'scale(0.9)';
    statusArea.style.opacity = '0.7';
    
    setTimeout(() => {
        statusArea.style.transform = 'scale(1)';
        statusArea.style.opacity = '1';
        statusArea.style.transition = 'all 0.3s ease';
    }, 50);
}

// Создание конфетти
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `fall ${Math.random() * 2 + 1}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Добавление CSS для анимаций
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shine {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
    `;
    document.head.appendChild(style);
}

// Создание фоновых элементов
function createWeatherBackgrounds() {
    const weatherTypes = ['sunny', 'cloudy', 'rainy', 'snowy', 'thunderstorm'];
    
    weatherTypes.forEach(type => {
        const background = document.createElement('div');
        background.className = `weather-background ${type}`;
        document.body.appendChild(background);
    });
}

// Экспорт функций для использования в других модулях
window.Animations = {
    animatePageLoad,
    animateWeatherCard,
    applyWeatherTheme,
    updateWeatherBackground,
    updateBodyBackground,
    addWeatherEffects,
    addSunbeams,
    addClouds,
    addLightning,
    animateStatus,
    createConfetti,
    addAnimationStyles,
    createWeatherBackgrounds
};
