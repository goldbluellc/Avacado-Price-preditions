function acceptProposal() {
    // Show celebration message
    const message = document.getElementById('message');
    message.style.display = 'block';
    
    // Redirect to celebration page after a short delay
    setTimeout(() => {
        window.location.href = '/accept';
    }, 500);
}

function moveButton() {
    const noBtn = document.getElementById('noBtn');
    const randomX = Math.random() * (window.innerWidth - noBtn.offsetWidth - 100) + 50;
    const randomY = Math.random() * (window.innerHeight - noBtn.offsetHeight - 100) + 50;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}
