document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible if you want it to animate only once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements that need to animate on scroll
    const animatedElements = document.querySelectorAll('.scroll-animate');
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
