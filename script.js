document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav__toggle');
    const header = document.querySelector('.header'); // Select the header
    
    // Create the mobile nav element dynamically
    const mobileNav = document.createElement('div');
    mobileNav.className = 'nav--mobile';
    const mainNav = document.querySelector('.nav').cloneNode(true);
    mobileNav.appendChild(mainNav);
    header.appendChild(mobileNav);

    navToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        // Optional: change icon to 'X'
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Scroll-triggered Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => observer.observe(el));

});