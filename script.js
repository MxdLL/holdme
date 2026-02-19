function nextSlide(slideNumber) {
    // Hide all slides
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });

    // Show the target slide
    document.getElementById(`slide-${slideNumber}`).classList.add('active');
}

function forgive() {
    // Hide all slides
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });

    // Show success slide
    document.getElementById('slide-success').classList.add('active');

    // Trigger confetti
    createConfetti();
}

function moveButton(btn) {
    // Get button dimensions
    const btnRect = btn.getBoundingClientRect();
    const cardRect = document.querySelector('.card').getBoundingClientRect();

    // Calculate random position within the card but ensuring it doesn't overlap too much with the Yes button or go outside
    // Simple logic: randomize translation in X and Y
    const newX = (Math.random() - 0.5) * 200; // Move range -100 to 100
    const newY = (Math.random() - 0.5) * 200;

    btn.style.transform = `translate(${newX}px, ${newY}px)`;

    // Make it 'absolute' relative to its current spot essentially to allow free movement if needed, 
    // but transform is usually enough for visual trickery.
    // To make it truly unclickable/runaway, we can use absolute positioning.

    btn.style.position = 'absolute';
    const cardWidth = cardRect.width;
    const cardHeight = cardRect.height;

    // More robust random position
    const randomX = Math.random() * (cardWidth - btnRect.width - 40); // 40px padding
    const randomY = Math.random() * (cardHeight - btnRect.height - 40);

    btn.style.left = `${randomX}px`;
    btn.style.top = `${randomY}px`;
    btn.style.transform = 'none'; // Reset transform if using left/top
}

function createConfetti() {
    const colors = ['#ff99ac', '#ffccd5', '#ffe6ea', '#ffd166', '#06d6a0', '#118ab2'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('heart-bg'); // Reusing class for simplified styling or creating specific one
        confetti.innerHTML = '❤️';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10vh';
        confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
        confetti.style.animationDuration = Math.random() * 2 + 3 + 's';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(confetti);

        // Simple fall animation
        confetti.animate([
            { transform: `translate3d(0,0,0)`, opacity: 1 },
            { transform: `translate3d(${Math.random() * 100 - 50}px, 100vh, 0) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 2000 + 3000,
            easing: 'linear',
            fill: 'forwards'
        });
    }
}

// Create background floating hearts on load
window.onload = function () {
    const bgContainer = document.querySelector('.background-hearts');
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.innerHTML = '♥';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        bgContainer.appendChild(heart);
    }
};
