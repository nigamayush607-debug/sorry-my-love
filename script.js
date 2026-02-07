// Start background music on first user click (e.g., "Open Message" button)
document.addEventListener('DOMContentLoaded', function() {
    const music = document.getElementById('bgMusic');
    const openButton = document.getElementById('openMessage');
    
    if (openButton) {
        openButton.addEventListener('click', function() {
            music.play();
        });
    }
});

// Soft confetti burst on "Let's Talk" button click (Page 3)
document.addEventListener('DOMContentLoaded', function() {
    const letsTalkButton = document.getElementById('letsTalk');
    
    if (letsTalkButton) {
        letsTalkButton.addEventListener('click', function() {
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.animationDelay = Math.random() * 2 + 's';
                document.body.appendChild(confetti);
                
                // Remove confetti after animation
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }
        });
    }
});