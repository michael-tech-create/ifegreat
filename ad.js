/**
 * ifygreate Electronics - Main Script
 * Handles UI enhancements and basic interactivity.
 */

document.addEventListener("DOMContentLoaded", () => {
    // Select the main header
    const header = document.getElementById('main-header');

    // Add scroll event listener to modify header styling on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)";
        } else {
            // Reverts to original subtle shadow
            header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)";
        }
    });

    // Note: real AdSense ad units render inside a cross-origin iframe Google
    // controls, so custom click tracking on them isn't possible (and is
    // against AdSense policy). Click/impression stats live in your AdSense
    // dashboard instead — nothing to wire up here.

    // Reveal product cards on scroll, one time each, staggered slightly
    const cards = document.querySelectorAll('.product-card');
    if ('IntersectionObserver' in window && cards.length) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('is-visible'), i * 60);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        cards.forEach(card => revealObserver.observe(card));
    } else {
        // No IntersectionObserver support (or no cards) — just show them
        cards.forEach(card => card.classList.add('is-visible'));
    }
});