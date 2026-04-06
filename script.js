document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const welcomeScreen = document.getElementById('welcome-screen');
    const enterBtn = document.getElementById('enter-btn');
    const mainContent = document.getElementById('main-content');
    const uiControls = document.getElementById('ui-controls');
    const typingTextElement = document.getElementById('typing-text');
    const revealBtn = document.getElementById('reveal-btn');
    const hiddenMessage = document.getElementById('hidden-message');
    const confettiBtn = document.getElementById('confetti-btn');
    
    // Audio Elements
    const bgMusic = document.getElementById('bg-music');
    const musicToggleBtn = document.getElementById('music-toggle');
    let isMusicPlaying = false;

    // Theme Elements
    const themeToggleBtn = document.getElementById('theme-toggle');
    let isDarkMode = false;

    // ==========================================
    // INITIALIZATION & WELCOME
    // ==========================================
    enterBtn.addEventListener('click', () => {
        // Fade out welcome screen
        welcomeScreen.style.opacity = '0';
        
        setTimeout(() => {
            welcomeScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            uiControls.classList.remove('hidden');
            
            // Start features
            startBackgroundMusic();
            typeWriterEffect();
            startFloatingShapes();
            
            // Re-trigger observer for elements now that main is visible
            document.querySelectorAll('.hidden-element').forEach(el => observer.observe(el));
        }, 1000);
    });

    // ==========================================
    // TYPING EFFECT
    // ==========================================
    const textToType = "To My Best Friend in the World...";
    let typeIndex = 0;
    
    function typeWriterEffect() {
        typingTextElement.classList.add('typing-cursor');
        
        const typeInterval = setInterval(() => {
            if (typeIndex < textToType.length) {
                typingTextElement.textContent += textToType.charAt(typeIndex);
                typeIndex++;
            } else {
                clearInterval(typeInterval);
                setTimeout(() => {
                    typingTextElement.classList.remove('typing-cursor');
                }, 2000);
            }
        }, 100); // 100ms per char
    }

    // ==========================================
    // SCROLL ANIMATIONS (Intersection Observer)
    // ==========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-element');
                entry.target.classList.remove('hidden-element');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Initial query but won't animate properly until they are unhidden, 
    // which we triggered inside the enter button.
    document.querySelectorAll('.hidden-element').forEach(el => observer.observe(el));

    // ==========================================
    // INTERACTIVE BUTTONS
    // ==========================================
    revealBtn.addEventListener('click', () => {
        revealBtn.style.display = 'none';
        hiddenMessage.classList.remove('hidden');
        hiddenMessage.classList.add('fade-in');
        
        // Slight scroll adjustment to make sure the message is in view
        setTimeout(() => {
            hiddenMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    });

    // ==========================================
    // AUDIO CONTROLS
    // ==========================================
    function startBackgroundMusic() {
        bgMusic.volume = 0.4;
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            updateMusicIcon();
        }).catch(err => {
            console.log("Audio auto-play prevented by browser:", err);
            isMusicPlaying = false;
            updateMusicIcon();
        });
    }

    musicToggleBtn.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            isMusicPlaying = false;
        } else {
            bgMusic.play();
            isMusicPlaying = true;
        }
        updateMusicIcon();
    });

    function updateMusicIcon() {
        const icon = musicToggleBtn.querySelector('i');
        if (isMusicPlaying) {
            icon.classList.remove('fa-music');
            icon.classList.add('fa-pause');
        } else {
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-music');
        }
    }

    // ==========================================
    // THEME CONTROLS (Dark/Light Toggle)
    // ==========================================
    themeToggleBtn.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        if (isDarkMode) {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
        }
    });

    // ==========================================
    // BACKGROUND ANIMATIONS (Hearts & Stars)
    // ==========================================
    const bgContainer = document.getElementById('bg-animation-container');
    const shapeColors = ['#ffb6c1', '#e6e6fa', '#ffdab9', '#f9e596', '#ffffff'];
    const shapes = ['fa-heart', 'fa-star'];

    function startFloatingShapes() {
        setInterval(createFloatingShape, 1500); // Create a new shape every 1.5s
    }

    function createFloatingShape() {
        const shape = document.createElement('i');
        const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
        const randomColor = shapeColors[Math.floor(Math.random() * shapeColors.length)];
        
        shape.classList.add('fa-solid', randomShape, 'floating-shape');
        
        // Random properties
        const size = Math.random() * 20 + 10; // 10px to 30px
        const leftPos = Math.random() * 100; // 0% to 100%
        const animationDur = Math.random() * 10 + 10; // 10s to 20s
        
        shape.style.color = randomColor;
        shape.style.fontSize = `${size}px`;
        shape.style.left = `${leftPos}vw`;
        shape.style.animationDuration = `${animationDur}s`;
        
        // Special float translation via CSS Custom Property for keyframes
        const translationValue = `calc(-100vh - ${size}px)`;
        // Actually, we use the standard css animation from the stylesheet which moves to -100vh - 100px
        
        bgContainer.appendChild(shape);

        // Remove element after animation ends to prevent memory leak
        setTimeout(() => {
            shape.remove();
        }, animationDur * 1000);
    }

    // ==========================================
    // CONFETTI GENERATOR (Final Surprise)
    // ==========================================
    confettiBtn.addEventListener('click', () => {
        createConfettiShower();
        // Change button text
        confettiBtn.textContent = 'Yay! 🎉✨';
        confettiBtn.classList.remove('pulse-btn');
        confettiBtn.disabled = true;
    });

    function createConfettiShower() {
        for (let i = 0; i < 150; i++) {
            setTimeout(createConfettiPiece, i * 20);
        }
    }

    function createConfettiPiece() {
        const piece = document.createElement('div');
        piece.classList.add('confetti');
        
        const colors = ['#ff69b4', '#9370db', '#87cefa', '#f0e68c', '#ffffff'];
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.width = `${Math.random() * 10 + 5}px`;
        piece.style.height = `${Math.random() * 20 + 10}px`;
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        // Random fall speed
        const dur = Math.random() * 3 + 2;
        piece.style.animationDuration = `${dur}s`;

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, dur * 1000);
    }
});
