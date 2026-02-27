document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('nameInput');
    const greetBtn = document.getElementById('greetBtn');
    const greetingOutput = document.getElementById('greetingOutput');
    const animationContainer = document.getElementById('animationContainer');

    const animationTypes = ['confetti', 'popper', 'burst'];

    // Store timeouts so we can cleanly clear them if button is clicked repeatedly
    let animationCleanups = [];

    // Also support 'Enter' key
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            triggerGreeting();
        }
    });

    greetBtn.addEventListener('click', triggerGreeting);

    function triggerGreeting() {
        const name = nameInput.value.trim();

        if (name) {
            // Display dynamic greeting with animation
            greetingOutput.textContent = `Hello ${name} ✨`;

            // Re-trigger CSS animation
            greetingOutput.classList.remove('show');
            void greetingOutput.offsetWidth; // Force reflow
            greetingOutput.classList.add('show');

            // Clear existing background animations and timeouts to prevent overlap
            clearAnimations();

            // Randomly trigger exactly one animation
            const randomAnim = animationTypes[Math.floor(Math.random() * animationTypes.length)];
            runAnimation(randomAnim);
        } else {
            // Optional: Draw attention if empty
            nameInput.focus();
            nameInput.style.transform = 'translateX(-5px)';
            setTimeout(() => { nameInput.style.transform = 'translateX(5px)'; }, 100);
            setTimeout(() => { nameInput.style.transform = 'translateX(0)'; }, 200);
        }
    }

    function clearAnimations() {
        // Clear DOM nodes
        animationContainer.innerHTML = '';
        // Clear pending removal timeouts
        animationCleanups.forEach(clearTimeout);
        animationCleanups = [];
    }

    function runAnimation(type) {
        if (type === 'confetti') createConfetti();
        else if (type === 'popper') createPopper();
        else if (type === 'burst') createGlowingBurst();
    }

    // 1. Confetti Function
    function createConfetti() {
        const colors = ['#fca5a5', '#bef264', '#6ee7b7', '#93c5fd', '#c4b5fd', '#f9a8d4', '#fde047'];
        const fragment = document.createDocumentFragment();

        // Generate ~80 confetti pieces
        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('anim-confetti');

            // Random positioning and styling
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            // Randomize duration, delay, shape
            const duration = Math.random() * 2 + 2; // 2 to 4 seconds
            confetti.style.animationDuration = `${duration}s`;
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;

            const size = Math.random() * 10 + 6;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size * (Math.random() > 0.5 ? 2 : 0.5)}px`; // Mixed shapes

            fragment.appendChild(confetti);
        }

        animationContainer.appendChild(fragment);

        // Clear after longest possible time
        const timeoutId = setTimeout(clearAnimations, 4500);
        animationCleanups.push(timeoutId);
    }

    // 2. Party Popper Function
    function createPopper() {
        const colors = ['#fca5a5', '#bef264', '#6ee7b7', '#93c5fd', '#c4b5fd', '#f9a8d4', '#ffffff'];
        const fragment = document.createDocumentFragment();

        // Generate ~60 bursting particles from center bottom
        for (let i = 0; i < 60; i++) {
            const particle = document.createElement('div');
            particle.classList.add('anim-popper');

            // Calculate outward explosion trajectory
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 40 + 10; // View Height proportion velocity

            const tx = `${Math.cos(angle) * velocity}vh`;
            const ty = `${Math.sin(angle) * velocity - 30}vh`; // Bias upwards significantly

            particle.style.setProperty('--tx', tx);
            particle.style.setProperty('--ty', ty);
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            // Assorted sizes
            const size = Math.random() * 8 + 4;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            if (Math.random() > 0.7) particle.style.borderRadius = '0'; // Add some squares

            fragment.appendChild(particle);
        }

        animationContainer.appendChild(fragment);

        const timeoutId = setTimeout(clearAnimations, 1600);
        animationCleanups.push(timeoutId);
    }

    // 3. Glowing Burst Function
    function createGlowingBurst() {
        const burst = document.createElement('div');
        burst.classList.add('anim-burst');

        // Ensure starting size covers a bit of area
        burst.style.width = '2vw';
        burst.style.height = '2vw';

        animationContainer.appendChild(burst);

        const timeoutId = setTimeout(clearAnimations, 1300);
        animationCleanups.push(timeoutId);
    }
});
