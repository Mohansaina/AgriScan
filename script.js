// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Adjust for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Adjust scroll position for fixed header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Form fallback for older browsers
document.addEventListener('DOMContentLoaded', function() {
    const formContainer = document.querySelector('.form-container');
    const formLink = document.querySelector('.form-container + .btn');
    
    // Check if iframe is not loading properly
    if (formContainer && formLink) {
        const iframe = formContainer.querySelector('iframe');
        
        // If iframe doesn't load, show fallback option
        iframe.addEventListener('error', function() {
            formContainer.innerHTML = '<p>Having trouble loading the form? Click the button below to access it directly.</p>';
        });
    }
});

// Simple animation on scroll for elements
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.problem-item, .solution-item, .feature').forEach(el => {
        observer.observe(el);
    });
});