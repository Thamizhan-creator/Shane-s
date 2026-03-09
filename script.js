/* ═══════════════════════════════════════════════════════════════
   🎂 BIRTHDAY SURPRISE - INTERACTIVE SCRIPT
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── CINEMATIC LOADING SEQUENCE ──
    const loadingScreen = document.getElementById('loading-screen');
    const loadingBar = document.getElementById('loading-bar');
    const loadingTexts = [
        document.getElementById('loading-text-1'),
        document.getElementById('loading-text-2'),
        document.getElementById('loading-text-3'),
        document.getElementById('loading-text-4')
    ];
    const loadingReveal = document.getElementById('loading-reveal');

    let currentText = 0;
    const textTimings = [0, 1500, 3000, 4500];
    const barProgress = [0, 25, 50, 75, 100];

    function showLoadingText(index) {
        if (index > 0) {
            loadingTexts[index - 1].classList.remove('active');
            loadingTexts[index - 1].classList.add('fade-out-text');
        }
        if (index < loadingTexts.length) {
            loadingTexts[index].classList.add('active');
        }
    }

    // Start loading sequence
    textTimings.forEach((time, i) => {
        setTimeout(() => {
            showLoadingText(i);
            loadingBar.style.width = barProgress[i + 1] + '%';
        }, time);
    });

    // Final reveal after loading
    setTimeout(() => {
        loadingTexts[3].classList.remove('active');
        loadingTexts[3].classList.add('fade-out-text');
        loadingBar.style.width = '100%';
        setTimeout(() => {
            loadingReveal.classList.add('show');
        }, 400);
    }, 6000);

    // Hide loading screen
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        document.querySelector('.music-btn').classList.add('visible');
        startFloatingHearts();
        startSparkles();
    }, 8000);


    // ── FLOATING HEARTS ──
    const heartsContainer = document.getElementById('hearts-container');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞', '🌹', '🩷'];

    function createHeart() {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 15 + 12) + 'px';
        heart.style.animationDuration = (Math.random() * 8 + 8) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heartsContainer.appendChild(heart);
        setTimeout(() => heart.remove(), 18000);
    }

    function startFloatingHearts() {
        // Create initial batch
        for (let i = 0; i < 8; i++) {
            setTimeout(() => createHeart(), i * 300);
        }
        // Keep creating
        setInterval(createHeart, 2000);
    }


    // ── SPARKLES ──
    const sparklesContainer = document.getElementById('sparkles-container');

    function createSparkle() {
        const sparkle = document.createElement('span');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.width = (Math.random() * 4 + 2) + 'px';
        sparkle.style.height = sparkle.style.width;
        sparkle.style.animationDuration = (Math.random() * 6 + 6) + 's';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        sparklesContainer.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 15000);
    }

    function startSparkles() {
        for (let i = 0; i < 10; i++) {
            setTimeout(() => createSparkle(), i * 200);
        }
        setInterval(createSparkle, 1500);
    }


    // ── MUSIC CONTROL ──
    const musicBtn = document.getElementById('music-btn');
    const bgMusic = document.getElementById('bg-music');
    bgMusic.volume = 0.3;

    musicBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play().catch(() => {});
            musicBtn.classList.add('playing');
        } else {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
        }
    });


    // ── OPEN SURPRISE BUTTON ──
    const openSurpriseBtn = document.getElementById('open-surprise-btn');
    openSurpriseBtn.addEventListener('click', () => {
        // Try to play music on button click
        bgMusic.play().catch(() => {});
        musicBtn.classList.add('playing');

        // Smooth scroll to Our Story
        document.getElementById('our-story').scrollIntoView({ behavior: 'smooth' });
    });


    // ── SCROLL ANIMATIONS (IntersectionObserver) ──
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach((item, i) => {
        item.style.transitionDelay = (i * 0.2) + 's';
        observer.observe(item);
    });

    // Observe polaroid photos
    document.querySelectorAll('.polaroid').forEach((item, i) => {
        item.style.transitionDelay = (i * 0.15) + 's';
        observer.observe(item);
    });

    // Observe reason cards
    document.querySelectorAll('.reason-card').forEach((item, i) => {
        item.style.transitionDelay = (i * 0.12) + 's';
        observer.observe(item);
    });

    // Observe letter container
    document.querySelectorAll('.letter-container').forEach(item => {
        observer.observe(item);
    });

    // Observe final text lines
    document.querySelectorAll('.final-line').forEach((item, i) => {
        item.style.transitionDelay = (i * 0.3) + 's';
        observer.observe(item);
    });


    // ── FINAL SURPRISE BUTTON ──
    const finalSurpriseBtn = document.getElementById('final-surprise-btn');
    const finalReveal = document.getElementById('final-reveal');
    const fireworksCanvas = document.getElementById('fireworks-canvas');

    finalSurpriseBtn.addEventListener('click', () => {
        finalSurpriseBtn.style.display = 'none';
        finalReveal.classList.add('show');
        fireworksCanvas.classList.add('active');
        startFireworks();
        launchConfetti();

        // Extra floating hearts burst
        for (let i = 0; i < 20; i++) {
            setTimeout(() => createHeart(), i * 100);
        }
    });


    // ── FIREWORKS ANIMATION ──
    function startFireworks() {
        const canvas = fireworksCanvas;
        const ctx = canvas.getContext('2d');
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        const particles = [];
        const fireworkColors = [
            '#ff4081', '#e91e63', '#ff6b6b', '#ffd54f',
            '#ce93d8', '#b39ddb', '#ff8a80', '#ea80fc',
            '#f48fb1', '#ffab91', '#fff176', '#80deea'
        ];

        class Particle {
            constructor(x, y, color, velocity, size) {
                this.x = x;
                this.y = y;
                this.color = color;
                this.velocity = velocity;
                this.alpha = 1;
                this.decay = Math.random() * 0.015 + 0.005;
                this.size = size || 2;
                this.gravity = 0.02;
            }
            update() {
                this.velocity.x *= 0.99;
                this.velocity.y *= 0.99;
                this.velocity.y += this.gravity;
                this.x += this.velocity.x;
                this.y += this.velocity.y;
                this.alpha -= this.decay;
            }
            draw() {
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
                ctx.closePath();
                ctx.restore();
            }
        }

        function createFirework() {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height * 0.5;
            const count = 80 + Math.floor(Math.random() * 40);
            const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];

            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 / count) * i;
                const speed = Math.random() * 4 + 1;
                particles.push(new Particle(x, y, color, {
                    x: Math.cos(angle) * speed,
                    y: Math.sin(angle) * speed
                }, Math.random() * 2 + 1));
            }
        }

        let fireworkInterval = setInterval(createFirework, 500);
        // Initial burst
        for (let i = 0; i < 3; i++) {
            setTimeout(createFirework, i * 200);
        }

        function animate() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            for (let i = particles.length - 1; i >= 0; i--) {
                particles[i].update();
                particles[i].draw();
                if (particles[i].alpha <= 0) {
                    particles.splice(i, 1);
                }
            }
            requestAnimationFrame(animate);
        }

        animate();

        // Stop after 10 seconds
        setTimeout(() => clearInterval(fireworkInterval), 10000);
    }


    // ── CONFETTI ──
    function launchConfetti() {
        const container = document.getElementById('confetti-container');
        const colors = ['#ff4081', '#ffd54f', '#ce93d8', '#ff6b6b', '#b39ddb', '#ff8a80', '#ea80fc', '#f48fb1'];

        for (let i = 0; i < 80; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti-piece');
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.width = (Math.random() * 8 + 5) + 'px';
                confetti.style.height = (Math.random() * 15 + 8) + 'px';
                confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
                container.appendChild(confetti);
                setTimeout(() => confetti.remove(), 6000);
            }, i * 50);
        }
    }


    // ── WINDOW RESIZE HANDLER ──
    window.addEventListener('resize', () => {
        if (fireworksCanvas.classList.contains('active')) {
            fireworksCanvas.width = fireworksCanvas.offsetWidth;
            fireworksCanvas.height = fireworksCanvas.offsetHeight;
        }
    });

});
