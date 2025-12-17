document.addEventListener("DOMContentLoaded", () => {
    const targetImage = document.querySelector('.animate-target');
    const triggerSection = document.querySelector('#product');

    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                targetImage.classList.add('is-visible');
                observer.unobserve(entry.target); 
            } 
        });
    }, options);

    if (triggerSection) {
        observer.observe(triggerSection);
    }
});