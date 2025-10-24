/*
 * Organica Website - Interactivity Script
 * Handles Mobile Navigation and Scroll-Based Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------
    // 1. Mobile Menu Toggle
    // ----------------------------------
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Accessibility update for menu icon
        menuToggle.textContent = navMenu.classList.contains('active') ? '✖' : '☰';
    });
    
    // Close menu when a link is clicked (for single-page navigation)
    document.querySelectorAll('#nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.textContent = '☰';
            }
        });
    });


    // ----------------------------------
    // 2. Intersection Observer for Fade-In Animations
    // ----------------------------------

    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the item is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the visible class to trigger the CSS transition
                entry.target.classList.add('is-visible');
                // Stop observing once it's visible to optimize performance
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Target all sections marked for animation
    const sectionsToObserve = document.querySelectorAll('.fade-in-section');
    sectionsToObserve.forEach(section => {
        observer.observe(section);
    });
});