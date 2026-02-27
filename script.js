// Particle System
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 60;

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }

    draw() {
        ctx.fillStyle = `rgba(224, 172, 105, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', initParticles);
initParticles();
animateParticles();

// Screen Management
const screens = document.querySelectorAll('.screen');

function showScreen(screenId) {
    screens.forEach(s => s.classList.remove('active'));
    const nextScreen = document.getElementById(screenId);
    nextScreen.classList.add('active');

    // Trigger specific background changes
    if (screenId === 'screen-fear') {
        document.body.classList.add('wine-bg');
    } else if (screenId === 'screen-intro') {
        document.body.classList.remove('wine-bg');
    }
}

// Tear Animation for Letter
function createTear() {
    const container = document.getElementById('tears-container');
    if (!container) return;

    const tear = document.createElement('div');
    tear.className = 'tear';
    tear.style.left = Math.random() * 100 + '%';
    tear.style.animationDuration = (Math.random() * 2 + 2) + 's';
    container.appendChild(tear);

    setTimeout(() => {
        tear.remove();
    }, 4000);
}

let tearInterval;

// Button Event Listeners
document.getElementById('btn-start').addEventListener('click', () => {
    showScreen('screen-apology');
    tearInterval = setInterval(createTear, 500);
});

document.getElementById('btn-to-fear').addEventListener('click', () => {
    showScreen('screen-fear');
    clearInterval(tearInterval);
});

document.getElementById('btn-to-promises').addEventListener('click', () => {
    showScreen('screen-promises');
});

document.getElementById('btn-to-final').addEventListener('click', () => {
    showScreen('screen-final');
});

const handleForgiveness = () => {
    document.getElementById('final-buttons').classList.add('hidden');
    const container = document.getElementById('heart-merge-container');
    const heartSplit = container.querySelector('.heart-split');
    const finalHeart = container.querySelector('.final-heart');

    container.classList.remove('hidden');

    // Phase 1: Show broken hearts
    setTimeout(() => {
        container.classList.add('visible');
    }, 100);

    // Phase 2: Start merging
    setTimeout(() => {
        heartSplit.classList.add('merging');
    }, 1500);

    // Phase 3: Become one
    setTimeout(() => {
        heartSplit.classList.add('hidden');
        finalHeart.classList.remove('hidden');
    }, 3500);
};

document.getElementById('btn-forgive').addEventListener('click', handleForgiveness);
document.getElementById('btn-build').addEventListener('click', handleForgiveness);
