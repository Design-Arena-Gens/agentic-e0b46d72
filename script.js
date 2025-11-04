// Sakura Petal Animation
class SakuraPetal {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height;
        this.size = Math.random() * 8 + 4;
        this.speed = Math.random() * 1 + 0.5;
        this.wobble = Math.random() * 2;
        this.wobbleSpeed = Math.random() * 0.05 + 0.02;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 2 - 1;
    }

    update() {
        this.y += this.speed;
        this.x += Math.sin(this.wobble) * 2;
        this.wobble += this.wobbleSpeed;
        this.rotation += this.rotationSpeed;

        if (this.y > this.canvas.height) {
            this.y = -20;
            this.x = Math.random() * this.canvas.width;
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;

        // Draw petal shape
        ctx.fillStyle = '#ffb7c5';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(this.size, -this.size / 2, this.size, this.size);
        ctx.quadraticCurveTo(this.size / 2, this.size, 0, 0);
        ctx.fill();

        ctx.restore();
    }
}

// Initialize Sakura Canvas
const sakuraCanvas = document.getElementById('sakuraCanvas');
const ctx = sakuraCanvas.getContext('2d');

function resizeCanvas() {
    sakuraCanvas.width = window.innerWidth;
    sakuraCanvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const petals = [];
const petalCount = 50;

for (let i = 0; i < petalCount; i++) {
    petals.push(new SakuraPetal(sakuraCanvas));
}

function animateSakura() {
    ctx.clearRect(0, 0, sakuraCanvas.width, sakuraCanvas.height);

    petals.forEach(petal => {
        petal.update();
        petal.draw(ctx);
    });

    requestAnimationFrame(animateSakura);
}

animateSakura();

// Navigation System
const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const viewName = btn.dataset.view;

        // Update active nav button
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Switch views
        views.forEach(view => view.classList.remove('active'));
        document.getElementById(`${viewName}View`).classList.add('active');

        // Initialize view-specific content
        if (viewName === 'dashboard') {
            initConstellation();
        }
    });
});

// Constellation Navigation
function initConstellation() {
    const svg = document.getElementById('constellationSVG');
    const width = 800;
    const height = 600;
    const centerX = width / 2;
    const centerY = height / 2;

    // Clear existing content
    while (svg.childNodes.length > 1) {
        svg.removeChild(svg.lastChild);
    }

    const features = [
        { name: '単語', icon: '📝', angle: 0, radius: 150, color: '#ff2bf1' },
        { name: '文法', icon: '📚', angle: 60, radius: 150, color: '#e935c1' },
        { name: '聞く', icon: '🎧', angle: 120, radius: 150, color: '#29fff2' },
        { name: '話す', icon: '🗣️', angle: 180, radius: 150, color: '#ffb7c5' },
        { name: '読む', icon: '📖', angle: 240, radius: 150, color: '#87ceeb' },
        { name: '書く', icon: '✍️', angle: 300, radius: 150, color: '#ff2bf1' }
    ];

    const centerNode = {
        x: centerX,
        y: centerY
    };

    // Draw lines from center to nodes
    features.forEach(feature => {
        const angle = (feature.angle * Math.PI) / 180;
        const x = centerX + Math.cos(angle) * feature.radius;
        const y = centerY + Math.sin(angle) * feature.radius;

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', centerX);
        line.setAttribute('y1', centerY);
        line.setAttribute('x2', x);
        line.setAttribute('y2', y);
        line.classList.add('constellation-line');
        svg.appendChild(line);
    });

    // Draw center node
    const centerGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    centerGroup.classList.add('constellation-node');

    const centerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    centerCircle.setAttribute('cx', centerX);
    centerCircle.setAttribute('cy', centerY);
    centerCircle.setAttribute('r', 25);
    centerCircle.setAttribute('fill', 'url(#centerGradient)');
    centerCircle.setAttribute('filter', 'url(#glow)');

    const centerText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    centerText.setAttribute('x', centerX);
    centerText.setAttribute('y', centerY + 6);
    centerText.setAttribute('text-anchor', 'middle');
    centerText.setAttribute('font-size', '20');
    centerText.textContent = '🌸';

    centerGroup.appendChild(centerCircle);
    centerGroup.appendChild(centerText);
    svg.appendChild(centerGroup);

    // Add gradient for center
    const defs = svg.querySelector('defs');
    const centerGradient = document.createElementNS('http://www.w3.org/2000/svg', 'radialGradient');
    centerGradient.id = 'centerGradient';
    centerGradient.innerHTML = `
        <stop offset="0%" style="stop-color:#ff2bf1;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#e935c1;stop-opacity:1" />
    `;
    defs.appendChild(centerGradient);

    // Draw feature nodes
    features.forEach(feature => {
        const angle = (feature.angle * Math.PI) / 180;
        const x = centerX + Math.cos(angle) * feature.radius;
        const y = centerY + Math.sin(angle) * feature.radius;

        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.classList.add('constellation-node');

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
        circle.setAttribute('r', 15);
        circle.setAttribute('fill', feature.color);
        circle.setAttribute('filter', 'url(#glow)');

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y + 5);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '16');
        text.textContent = feature.icon;

        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', x);
        label.setAttribute('y', y + 35);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('font-size', '14');
        label.setAttribute('fill', '#ffffff');
        label.textContent = feature.name;

        group.appendChild(circle);
        group.appendChild(text);
        group.appendChild(label);

        group.addEventListener('click', () => {
            showFeatureModal(feature);
        });

        svg.appendChild(group);
    });
}

function showFeatureModal(feature) {
    alert(`${feature.name} セクションを開きます！`);
}

// Initialize constellation on load
initConstellation();

// Flashcard System
const flashcardData = [
    { front: '食べる', reading: 'たべる', back: 'to eat', example: 'ご飯を食べます', translation: 'I eat rice' },
    { front: '飲む', reading: 'のむ', back: 'to drink', example: '水を飲みます', translation: 'I drink water' },
    { front: '見る', reading: 'みる', back: 'to see/watch', example: 'テレビを見ます', translation: 'I watch TV' },
    { front: '行く', reading: 'いく', back: 'to go', example: '学校に行きます', translation: 'I go to school' },
    { front: '来る', reading: 'くる', back: 'to come', example: '友達が来ます', translation: 'A friend comes' },
    { front: '話す', reading: 'はなす', back: 'to speak', example: '日本語を話します', translation: 'I speak Japanese' },
    { front: '読む', reading: 'よむ', back: 'to read', example: '本を読みます', translation: 'I read books' },
    { front: '書く', reading: 'かく', back: 'to write', example: '手紙を書きます', translation: 'I write letters' },
    { front: '聞く', reading: 'きく', back: 'to listen/hear', example: '音楽を聞きます', translation: 'I listen to music' },
    { front: '勉強する', reading: 'べんきょうする', back: 'to study', example: '毎日勉強します', translation: 'I study every day' },
    { front: '買う', reading: 'かう', back: 'to buy', example: '服を買います', translation: 'I buy clothes' },
    { front: '売る', reading: 'うる', back: 'to sell', example: '車を売ります', translation: 'I sell the car' },
    { front: '作る', reading: 'つくる', back: 'to make', example: '料理を作ります', translation: 'I make food' },
    { front: '寝る', reading: 'ねる', back: 'to sleep', example: '11時に寝ます', translation: 'I sleep at 11 o\'clock' },
    { front: '起きる', reading: 'おきる', back: 'to wake up', example: '7時に起きます', translation: 'I wake up at 7 o\'clock' },
    { front: '歩く', reading: 'あるく', back: 'to walk', example: '公園を歩きます', translation: 'I walk in the park' },
    { front: '走る', reading: 'はしる', back: 'to run', example: '速く走ります', translation: 'I run fast' },
    { front: '泳ぐ', reading: 'およぐ', back: 'to swim', example: 'プールで泳ぎます', translation: 'I swim in the pool' },
    { front: '待つ', reading: 'まつ', back: 'to wait', example: 'バスを待ちます', translation: 'I wait for the bus' },
    { front: '会う', reading: 'あう', back: 'to meet', example: '友達に会います', translation: 'I meet a friend' }
];

let currentCardIndex = 0;

const flashcard = document.getElementById('flashcard');
const flipBtn = document.getElementById('flipCard');
const prevBtn = document.getElementById('prevCard');
const nextBtn = document.getElementById('nextCard');
const cardCounter = document.getElementById('cardCounter');

function updateFlashcard() {
    const card = flashcardData[currentCardIndex];

    const frontContent = flashcard.querySelector('.flashcard-front .card-content');
    const backContent = flashcard.querySelector('.flashcard-back .card-content');

    frontContent.innerHTML = `
        <h2 class="japanese-text">${card.front}</h2>
        <p class="reading">${card.reading}</p>
    `;

    backContent.innerHTML = `
        <h2>${card.back}</h2>
        <p class="example japanese-text">${card.example}</p>
        <p class="example-translation">${card.translation}</p>
    `;

    cardCounter.textContent = `${currentCardIndex + 1} / ${flashcardData.length}`;

    // Reset flip
    flashcard.classList.remove('flipped');
}

flipBtn.addEventListener('click', () => {
    flashcard.classList.toggle('flipped');
});

flashcard.addEventListener('click', () => {
    flashcard.classList.toggle('flipped');
});

prevBtn.addEventListener('click', () => {
    currentCardIndex = (currentCardIndex - 1 + flashcardData.length) % flashcardData.length;
    updateFlashcard();
});

nextBtn.addEventListener('click', () => {
    currentCardIndex = (currentCardIndex + 1) % flashcardData.length;
    updateFlashcard();
});

// Keyboard navigation for flashcards
document.addEventListener('keydown', (e) => {
    const flashcardsView = document.getElementById('flashcardsView');
    if (!flashcardsView.classList.contains('active')) return;

    if (e.key === 'ArrowLeft') {
        prevBtn.click();
    } else if (e.key === 'ArrowRight') {
        nextBtn.click();
    } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        flipBtn.click();
    }
});

updateFlashcard();

// Edge Drawers
const leftDrawer = document.getElementById('leftDrawer');
const rightDrawer = document.getElementById('rightDrawer');

document.querySelectorAll('.drawer-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        const drawerSide = toggle.dataset.drawer;
        const drawer = drawerSide === 'left' ? leftDrawer : rightDrawer;
        drawer.classList.toggle('open');
    });
});

// Progress Ring Animation
function animateProgress(percentage) {
    const circle = document.getElementById('progressCircle');
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    // Create gradient for progress
    const svg = circle.parentElement;
    const defs = svg.querySelector('defs') || document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    if (!svg.querySelector('defs')) svg.appendChild(defs);

    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.id = 'progressGradient';
    gradient.innerHTML = `
        <stop offset="0%" style="stop-color:#ff2bf1;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#29fff2;stop-opacity:1" />
    `;
    defs.appendChild(gradient);

    circle.style.strokeDashoffset = offset;
}

animateProgress(75);

// Interactive hover effects for cards
document.querySelectorAll('.glass-card, .stack-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Story and Game card interactions
document.querySelectorAll('.neon-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (!this.classList.contains('special')) {
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.width = ripple.style.height = '100px';
            ripple.style.left = e.clientX - this.offsetLeft - 50 + 'px';
            ripple.style.top = e.clientY - this.offsetTop - 50 + 'px';
            ripple.style.animation = 'ripple 0.6s ease-out';

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        } else {
            // AI Story generation simulation
            const originalText = this.textContent;
            this.textContent = '生成中...';
            this.disabled = true;

            setTimeout(() => {
                alert('AI ストーリーを生成しました！\n\n「桜の下で」\n\n春の日、花子は公園で美しい桜を見ました...');
                this.textContent = originalText;
                this.disabled = false;
            }, 2000);
        }
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Constellation node animations
document.querySelectorAll('.constellation-node').forEach(node => {
    node.addEventListener('mouseenter', function() {
        this.style.filter = 'drop-shadow(0 0 20px rgba(255, 43, 241, 0.9))';
    });

    node.addEventListener('mouseleave', function() {
        this.style.filter = '';
    });
});

// Auto-save notes functionality
let notesTimer;
document.querySelectorAll('.note-item p').forEach(note => {
    note.setAttribute('contenteditable', 'true');
    note.addEventListener('input', () => {
        clearTimeout(notesTimer);
        notesTimer = setTimeout(() => {
            console.log('Notes saved:', note.textContent);
            // In a real app, this would save to backend/localStorage
        }, 1000);
    });
});

// Initialize app
console.log('🌸 日本語学習アプリ起動 - Japanese Learning App Initialized');
console.log('Made with ❤️ using Vanilla JavaScript');

// Performance optimization - lazy load heavy content
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.glass-card, .story-card, .game-card').forEach(el => {
    observer.observe(el);
});