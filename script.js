document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader Logic
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        // Trigger initial hero animation here if needed
    }, 1800); // 1.8s matches animation time roughly

    // 2. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.slide-up, .section-header');
    animatedElements.forEach(el => observer.observe(el));

    // 3. Header Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '1rem 3rem';
            navbar.style.background = 'rgba(5, 5, 5, 0.98)';
        } else {
            navbar.style.padding = '1.5rem 3rem';
            navbar.style.background = 'rgba(5, 5, 5, 0.9)';
        }

        // Parallax for Hero
        const scrolled = window.scrollY;
        const heroImage = document.querySelector('.hero-image');
        if (heroImage) {
            heroImage.style.transform = `scale(1.1) translateY(${scrolled * 0.1}px)`;
        }
    });

    // 4. Glitch Effect Random Trigger (Optional Enhancement)
    const glitchText = document.querySelector('.hero-title');
    if (glitchText) {
        setInterval(() => {
            glitchText.style.textShadow = `2px 2px 0px #ff6b00, -2px -2px 0px #00a8ff`;
            setTimeout(() => {
                glitchText.style.textShadow = '0 10px 30px rgba(0,0,0,0.5)';
            }, 100);
        }, 5000);
    }
});
