// 🎵 SOUNDS - Модуль для звуков и аудио эффектов

// Переменная для включения/выключения звука
let soundEnabled = true;

// Воспроизведение тона
function playTone(frequency, duration) {
    if (!soundEnabled) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
        console.log('Звук не может быть воспроизведен:', error);
    }
}

// Воспроизведение звука по типу
function playSound(type) {
    if (!soundEnabled) return;
    
    const sounds = {
        'success': { freq: 440, duration: 0.3 },
        'error': { freq: 220, duration: 0.5 },
        'theme': { freq: 550, duration: 0.2 },
        'effect': { freq: 660, duration: 0.4 },
        'joke': { freq: 880, duration: 0.6 },
        'search': { freq: 330, duration: 0.3 },
        'location': { freq: 440, duration: 0.4 }
    };
    
    const sound = sounds[type] || { freq: 440, duration: 0.3 };
    playTone(sound.freq, sound.duration);
}

// Воспроизведение звука погоды
function playWeatherSound(weatherType) {
    if (!soundEnabled) return;
    
    const weatherSounds = {
        'Clear': { freq: 440, duration: 0.5 },
        'Clouds': { freq: 330, duration: 0.3 },
        'Rain': { freq: 220, duration: 1.0 },
        'Snow': { freq: 660, duration: 0.8 },
        'Thunderstorm': { freq: 110, duration: 1.5 }
    };
    
    const sound = weatherSounds[weatherType] || { freq: 440, duration: 0.5 };
    playTone(sound.freq, sound.duration);
}

// Переключение звука
function toggleSound() {
    soundEnabled = !soundEnabled;
    
    if (soundEnabled) {
        playSound('success');
        return 'Звук включен! 🔊';
    } else {
        return 'Звук выключен! 🔇';
    }
}

// Получение статуса звука
function isSoundEnabled() {
    return soundEnabled;
}

// Воспроизведение мелодии успеха
function playSuccessMelody() {
    if (!soundEnabled) return;
    
    const melody = [440, 550, 660, 880]; // До-Ре-Ми-Фа
    melody.forEach((freq, index) => {
        setTimeout(() => {
            playTone(freq, 0.3);
        }, index * 200);
    });
}

// Воспроизведение мелодии ошибки
function playErrorMelody() {
    if (!soundEnabled) return;
    
    const melody = [220, 200, 180]; // Нисходящая мелодия
    melody.forEach((freq, index) => {
        setTimeout(() => {
            playTone(freq, 0.4);
        }, index * 300);
    });
}

// Воспроизведение мелодии поиска
function playSearchMelody() {
    if (!soundEnabled) return;
    
    const melody = [330, 440, 550]; // Восходящая мелодия
    melody.forEach((freq, index) => {
        setTimeout(() => {
            playTone(freq, 0.2);
        }, index * 150);
    });
}

// Воспроизведение мелодии геолокации
function playLocationMelody() {
    if (!soundEnabled) return;
    
    const melody = [440, 330, 440, 550]; // Специальная мелодия для геолокации
    melody.forEach((freq, index) => {
        setTimeout(() => {
            playTone(freq, 0.25);
        }, index * 200);
    });
}

// Воспроизведение мелодии смены темы
function playThemeChangeMelody() {
    if (!soundEnabled) return;
    
    const melody = [550, 660, 550]; // Короткая мелодия
    melody.forEach((freq, index) => {
        setTimeout(() => {
            playTone(freq, 0.2);
        }, index * 100);
    });
}

// Воспроизведение мелодии эффектов
function playEffectMelody() {
    if (!soundEnabled) return;
    
    const melody = [660, 880, 660, 440]; // Мелодия для эффектов
    melody.forEach((freq, index) => {
        setTimeout(() => {
            playTone(freq, 0.3);
        }, index * 200);
    });
}

// Воспроизведение мелодии шутки
function playJokeMelody() {
    if (!soundEnabled) return;
    
    const melody = [880, 660, 440, 220]; // Смешная нисходящая мелодия
    melody.forEach((freq, index) => {
        setTimeout(() => {
            playTone(freq, 0.4);
        }, index * 250);
    });
}

// Экспорт функций для использования в других модулях
window.Sounds = {
    playSound,
    playWeatherSound,
    toggleSound,
    isSoundEnabled,
    playSuccessMelody,
    playErrorMelody,
    playSearchMelody,
    playLocationMelody,
    playThemeChangeMelody,
    playEffectMelody,
    playJokeMelody
};
