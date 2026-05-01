// Create confetti effect
function createConfetti() {
    const colors = ['#ff1493', '#ff69b4', '#ffb6c1', '#ff6b9d'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.opacity = Math.random() * 0.5 + 0.5;
            confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s ease-out forwards`;
            document.body.appendChild(confetti);
        }, i * 50);
    }
}

// Trigger confetti on load
window.addEventListener('load', createConfetti);
