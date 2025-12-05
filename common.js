// Gestion de la progression et des données
let formData = JSON.parse(localStorage.getItem('formData') || '{}');
let audioContext = null;

// Sauvegarde automatique
function saveData(field, value) {
    formData[field] = value;
    localStorage.setItem('formData', JSON.stringify(formData));
}

function getData(field) {
    return formData[field];
}

// Gestion du timer
function updateTimer() {
    const startTime = parseInt(localStorage.getItem('startTime') || Date.now());
    localStorage.setItem('startTime', startTime);
    
    setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const timerElement = document.getElementById('timer');
        if (timerElement) {
            timerElement.textContent = elapsed + 's';
        }
        
        const stressLevels = ['😊', '😐', '😰', '😱', '💀'];
        const level = Math.min(4, Math.floor(elapsed / 30));
        const stressElement = document.getElementById('stress');
        if (stressElement) {
            stressElement.textContent = stressLevels[level];
        }
    }, 1000);
}

// Mise à jour de la barre de progression
function updateProgress(current, total) {
    const percent = Math.floor((current / total) * 100);
    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        progressFill.style.width = percent + '%';
        progressFill.textContent = percent + '%';
    }
    
    const currentField = document.getElementById('currentField');
    if (currentField) {
        currentField.textContent = current + '/' + total;
    }
}

// Sons
function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound(freq, duration) {
    try {
        initAudio();
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.frequency.value = freq;
        osc.type = 'sine';

        gain.gain.setValueAtTime(0.2, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + duration);
    } catch (e) {
        console.log('Audio non supporté');
    }
}

function vibrate(pattern) {
    if (navigator.vibrate) {
        navigator.vibrate(pattern);
    }
}

// Navigation
function goToNextField() {
    playSound(800, 0.3);
    vibrate([100, 50, 100]);
}

function goToPrevField() {
    playSound(600, 0.3);
}

// Réinitialisation
function resetForm() {
    if (confirm('⚠️ Voulez-vous vraiment recommencer ? Toutes les données seront perdues !')) {
        localStorage.clear();
        window.location.href = 'index.html';
    }
}

// Initialisation au chargement
document.addEventListener('DOMContentLoaded', () => {
    updateTimer();
    startAnnoyingEffects(); // 🔥 NOUVEAUTÉ
    
    // 🔥 Sons bruyants sur TOUS les boutons
    document.addEventListener('click', (e) => {
        // Tous les boutons, liens, etc.
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A' || e.target.closest('button') || e.target.closest('a')) {
            playSound(Math.random() * 2000 + 600, 0.3);
            vibrate([30]);
        }
    });
    
    // Sons sur hover des boutons
    document.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
            if (Math.random() > 0.7) { // 30% de chance
                playSound(Math.random() * 1200 + 400, 0.15);
            }
        }
    });
});

// ============================================
// 🔥 NOUVELLES FONCTIONNALITÉS ÉNERVANTES 🔥
// ============================================

// 1. Sons énervants aléatoires
const annoyingSounds = [
    { freq: 2000, duration: 0.1 }, // Bip aigu
    { freq: 150, duration: 0.2 },  // Buzz grave
    { freq: 1500, duration: 0.15 }, // Bip medium
    { freq: 3000, duration: 0.08 }, // Très aigu
    { freq: 100, duration: 0.3 }   // Très grave
];

function playAnnoyingSound() {
    const sound = annoyingSounds[Math.floor(Math.random() * annoyingSounds.length)];
    playSound(sound.freq, sound.duration);
}

// 2. Rotation 180° du formulaire
function flipForm() {
    const container = document.querySelector('.form-container');
    if (!container) return;
    
    container.classList.add('form-flipped');
    
    // Revenir à la normale après 3-5 secondes
    setTimeout(() => {
        container.classList.remove('form-flipped');
    }, 3000 + Math.random() * 2000);
}

// 3. Messages d'erreur variés
const errorMessages = {
    windows: [
        '❌ Windows a rencontré une erreur critique',
        '⚠️ Cette application a cessé de fonctionner',
        '🔴 Erreur système : 0x8007045D',
        '💀 Écran bleu imminent...',
        '⛔ Access Denied: Insufficient privileges'
    ],
    linux: [
        '$ Segmentation fault (core dumped)',
        '$ Permission denied: /dev/null',
        '$ bash: command not found',
        '$ Kernel panic - not syncing',
        '$ Error: Cannot allocate memory'
    ],
    mac: [
        '🍎 macOS a détecté un problème',
        '⚠️ Application Error: Unexpected quit',
        '🔴 Spinning Beach Ball of Death',
        '💥 Kernel Panic: CPU halted',
        '⛔ This app is damaged and can\'t be opened'
    ],
    web: [
        '🌐 ERR_CONNECTION_REFUSED',
        '⚠️ 500 Internal Server Error',
        '🔴 404 Not Found: Your sanity',
        '💀 ERR_INTERNET_DISCONNECTED',
        '⛔ SSL Certificate Error'
    ]
};

function showRandomError() {
    const types = Object.keys(errorMessages);
    const type = types[Math.floor(Math.random() * types.length)];
    const messages = errorMessages[type];
    const message = messages[Math.floor(Math.random() * messages.length)];
    
    const popup = document.createElement('div');
    popup.className = 'error-popup';
    popup.textContent = message;
    popup.style.top = Math.random() * (window.innerHeight - 100) + 'px';
    popup.style.left = Math.random() * (window.innerWidth - 300) + 'px';
    
    document.body.appendChild(popup);
    
    // Son bruyant plus fort pour les erreurs
    playSound(Math.random() * 3000 + 200, 0.4);
    vibrate([80, 50, 80]);
    
    // Disparaît après 2-4 secondes
    setTimeout(() => {
        popup.style.opacity = '0';
        popup.style.transition = 'opacity 0.5s';
        setTimeout(() => popup.remove(), 500);
    }, 2000 + Math.random() * 2000);
}

// 4. Emojis flottants énervants
const annoyingEmojis = ['😂', '🤣', '😈', '👿', '💀', '🔥', '⚡', '🤡', '👹', '😱'];

function spawnFloatingEmoji() {
    const emoji = annoyingEmojis[Math.floor(Math.random() * annoyingEmojis.length)];
    const element = document.createElement('div');
    element.className = 'floating-emoji';
    element.textContent = emoji;
    element.style.left = Math.random() * (window.innerWidth - 50) + 'px';
    element.style.top = window.innerHeight - 50 + 'px';
    
    document.body.appendChild(element);
    
    // Son bruyant aléatoire pour chaque emoji
    playSound(Math.random() * 2500 + 500, 0.2);
    
    setTimeout(() => element.remove(), 3000);
}

// 5. Bouton qui bouge CONSTAMMENT
let buttonMoveInterval = null;
let clickAttempts = 0; // Compteur de tentatives de clic
let requiredClicks = 0; // Nombre de clics requis (aléatoire entre 1-3)

function startButtonChaos(buttonSelector = '.validate-btn') {
    if (buttonMoveInterval) return; // Éviter les doublons
    
    clickAttempts = 0; // Réinitialiser le compteur
    requiredClicks = Math.floor(Math.random() * 3) + 1; // Aléatoire entre 1 et 3
    
    buttonMoveInterval = setInterval(() => {
        const btn = document.querySelector(buttonSelector);
        if (!btn) return;
        
        // Position aléatoire dans la fenêtre
        const maxX = window.innerWidth - btn.offsetWidth - 50;
        const maxY = window.innerHeight - btn.offsetHeight - 50;
        
        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;
        
        btn.style.left = newX + 'px';
        btn.style.top = newY + 'px';
        
        // Rotation aléatoire
        btn.style.transform = `rotate(${Math.random() * 360}deg)`;
        
    }, 800 + Math.random() * 700); // Bouge entre 800-1500ms (plus lent et gérable)
}

// Fonction pour intercepter le clic et déplacer le bouton
function handleButtonClick(event, callback) {
    clickAttempts++;
    
    if (clickAttempts < requiredClicks) {
        // Empêcher la validation et déplacer le bouton
        event.preventDefault();
        event.stopPropagation();
        
        const btn = event.currentTarget;
        
        // Déplacer immédiatement le bouton
        const maxX = window.innerWidth - btn.offsetWidth - 50;
        const maxY = window.innerHeight - btn.offsetHeight - 50;
        
        btn.style.left = Math.random() * maxX + 'px';
        btn.style.top = Math.random() * maxY + 'px';
        btn.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // Son et vibration de frustration
        playAnnoyingSound();
        vibrate([50]);
        
        // Message de frustration
        const remaining = requiredClicks - clickAttempts;
        const messages = [
            `😈 Pas si vite ! Encore ${remaining} fois...`,
            `🤣 Raté ! Il reste ${remaining} tentatives !`,
            `👿 Presque ! Plus que ${remaining} !`,
            `😂 Continue d'essayer ! ${remaining} de plus !`
        ];
        
        const msg = document.createElement('div');
        msg.style.position = 'fixed';
        msg.style.top = '50%';
        msg.style.left = '50%';
        msg.style.transform = 'translate(-50%, -50%)';
        msg.style.background = '#ff0080';
        msg.style.color = 'white';
        msg.style.padding = '20px 40px';
        msg.style.borderRadius = '10px';
        msg.style.fontSize = '1.5rem';
        msg.style.fontWeight = 'bold';
        msg.style.zIndex = '99999';
        msg.style.boxShadow = '0 0 20px rgba(0,0,0,0.5)';
        msg.textContent = messages[Math.floor(Math.random() * messages.length)];
        document.body.appendChild(msg);
        
        setTimeout(() => {
            msg.style.opacity = '0';
            msg.style.transition = 'opacity 0.3s';
            setTimeout(() => msg.remove(), 300);
        }, 1000);
        
        return false;
    } else {
        // Autoriser la validation après le nombre requis de tentatives
        clickAttempts = 0; // Réinitialiser pour la prochaine fois
        return true;
    }
}

function stopButtonChaos() {
    if (buttonMoveInterval) {
        clearInterval(buttonMoveInterval);
        buttonMoveInterval = null;
    }
    clickAttempts = 0; // Réinitialiser le compteur
}

// 6. Orchestration de tous les effets énervants
function startAnnoyingEffects() {
    // Sons aléatoires toutes les 8-15 secondes - PLUS BRUYANT
    setInterval(() => {
        if (Math.random() > 0.4) { // 60% de chance
            playSound(Math.random() * 3000 + 200, 0.3);
        }
    }, 8000 + Math.random() * 7000);
    
    // Rotation du formulaire toutes les 15-30 secondes - avec son
    setInterval(() => {
        if (Math.random() > 0.5) { // 50% de chance
            flipForm();
            playSound(Math.random() * 1800 + 800, 0.4);
        }
    }, 15000 + Math.random() * 15000);
    
    // Messages d'erreur toutes les 10-20 secondes
    setInterval(() => {
        if (Math.random() > 0.3) { // 70% de chance
            showRandomError();
        }
    }, 10000 + Math.random() * 10000);
    
    // Emojis flottants toutes les 5-12 secondes
    setInterval(() => {
        if (Math.random() > 0.5) { // 50% de chance
            spawnFloatingEmoji();
        }
    }, 5000 + Math.random() * 7000);
}

// 7. Fonction helper pour ajouter du texte glitch
function addGlitchEffect(element) {
    if (element) {
        element.classList.add('glitch-text');
        setTimeout(() => element.classList.remove('glitch-text'), 2000);
    }
}

// 8. Fonction helper pour attacher le comportement de clic frustrant au bouton
function attachFrustratingButton(buttonId, validationCallback) {
    const btn = document.getElementById(buttonId);
    if (!btn) {
        console.error('Bouton non trouvé:', buttonId);
        return;
    }
    
    // Retirer l'ancien onclick s'il existe
    btn.removeAttribute('onclick');
    
    // Attacher le nouvel événement
    btn.addEventListener('click', function(e) {
        if (!handleButtonClick(e, validationCallback)) {
            return; // Le bouton s'est déplacé, on ne valide pas
        }
        validationCallback(); // Validation autorisée après 3 clics
    });
}

// 9. Rotation 180° aléatoire pendant la saisie (minimum 2 fois)
function enableRandomFlipOnInput(inputSelector) {
    const input = document.querySelector(inputSelector);
    if (!input) return;
    
    const container = document.querySelector('.form-container');
    if (!container) return;
    
    let flipCount = 0;
    const minFlips = 2; // Minimum 2 rotations
    let hasFlipped = false;
    
    input.addEventListener('input', () => {
        // Probabilité de rotation augmente si pas encore assez de flips
        const flipProbability = flipCount < minFlips ? 0.15 : 0.05;
        
        if (Math.random() < flipProbability && !hasFlipped) {
            hasFlipped = true;
            flipCount++;
            
            // Rotation 180°
            container.classList.add('form-flipped');
            // Son bruyant plus fort lors de la rotation
            playSound(Math.random() * 2800 + 400, 0.5);
            vibrate([120, 60, 120]);
            
            // Message de frustration
            const msg = document.createElement('div');
            msg.style.position = 'fixed';
            msg.style.top = '20px';
            msg.style.left = '50%';
            msg.style.transform = 'translateX(-50%)';
            msg.style.background = '#ff0080';
            msg.style.color = 'white';
            msg.style.padding = '15px 30px';
            msg.style.borderRadius = '10px';
            msg.style.fontSize = '1.3rem';
            msg.style.fontWeight = 'bold';
            msg.style.zIndex = '99999';
            msg.textContent = ['🙃 Oups !', '😵 Tournez !', '🔄 Surprise !'][Math.floor(Math.random() * 3)];
            document.body.appendChild(msg);
            
            setTimeout(() => {
                msg.remove();
            }, 2000);
            
            // Revenir à la normale après 3-5 secondes
            setTimeout(() => {
                container.classList.remove('form-flipped');
                hasFlipped = false;
            }, 3000 + Math.random() * 2000);
        }
    });
}



