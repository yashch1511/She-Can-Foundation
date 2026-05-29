// Dark Mode Toggle
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    if (!themeToggle) {
        console.error('Theme toggle button not found');
        return;
    }

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        updateThemeIcon(themeToggle);
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const theme = body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
        updateThemeIcon(themeToggle);
        console.log('Dark mode toggled:', theme);
    });

    function updateThemeIcon(toggle) {
        const icon = toggle.querySelector('i');
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
});

// Modal Functionality
const modal = document.getElementById('modal');
const ctaButton = document.getElementById('ctaButton');
const joinBtn = document.getElementById('joinBtn');
const closeBtn = document.querySelector('.close');
const contactForm = document.getElementById('contactForm');

function openModal() {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

ctaButton.addEventListener('click', openModal);
joinBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

// Form Validation and Submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputs = contactForm.querySelectorAll('input, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            highlightError(input);
        } else {
            removeError(input);
        }
    });

    if (isValid) {
        // Show success message
        const formData = new FormData(contactForm);
        showSuccessMessage();
        contactForm.reset();
        setTimeout(closeModal, 2000);
    }
});

// Newsletter Form Handling
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]');
        
        if (email.value.trim()) {
            const btn = newsletterForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = '✓ Subscribed!';
            btn.style.background = '#4caf50';
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                email.value = '';
            }, 2000);
        }
    });
}

function highlightError(input) {
    input.style.borderColor = '#e91e63';
    input.style.boxShadow = '0 0 10px rgba(233, 30, 99, 0.3)';
}

function removeError(input) {
    input.style.borderColor = '';
    input.style.boxShadow = '';
}

function showSuccessMessage() {
    const originalText = contactForm.querySelector('button').textContent;
    const successBtn = contactForm.querySelector('button');
    successBtn.textContent = '✓ Submitted Successfully!';
    successBtn.style.background = '#4caf50';
    
    setTimeout(() => {
        successBtn.textContent = originalText;
        successBtn.style.background = '';
    }, 2000);
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with animation classes
document.addEventListener('DOMContentLoaded', () => {
    // Add scroll animation to cards and sections
    const animateElements = document.querySelectorAll(
        '.impact-card, .gallery-item, .stat-item, .about-image'
    );

    animateElements.forEach(element => {
        element.classList.add('scroll-animate');
        observer.observe(element);
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax Effect on Mouse Move
document.addEventListener('mousemove', (e) => {
    const circles = document.querySelectorAll('.circle');
    const moveX = (e.clientX * 0.5) / window.innerWidth;
    const moveY = (e.clientY * 0.5) / window.innerHeight;

    circles.forEach((circle, index) => {
        circle.style.transform = `translate(${moveX * (index + 1) * 50}px, ${moveY * (index + 1) * 50}px)`;
    });
});

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : element.textContent.includes('%') ? '%' : '');
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
        }
    }, 16);
}

// Animate numbers when they come into view
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            statNumbers.forEach(stat => {
                const targetValue = parseInt(stat.textContent);
                animateCounter(stat, targetValue);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Add Loading Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Mobile Menu Button
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
mobileMenuBtn.addEventListener('click', () => {
    console.log('Mobile menu clicked');
});

// Add Ripple Effect to Buttons
const buttons = document.querySelectorAll('.cta-button');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add CSS for Ripple Effect dynamically
const style = document.createElement('style');
style.textContent = `
    .cta-button {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// Performance Optimization - Lazy Loading for Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add Active Link Highlighting
const observerForNav = new IntersectionObserver((sections) => {
    sections.forEach(section => {
        const sectionID = section.target.getAttribute('id');
        const navLink = document.querySelector(`a[href="#${sectionID}"]`);
        
        if (section.isIntersecting) {
            if (navLink) {
                navLink.style.color = 'var(--accent-color)';
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('section[id]').forEach(section => {
    observerForNav.observe(section);
});

// Random background color for gallery overlays on hover
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach((item, index) => {
    const colors = ['#e91e63', '#9c27b0', '#ff6ec4'];
    item.addEventListener('mouseenter', function() {
        this.querySelector('.gallery-overlay').style.background = 
            `linear-gradient(135deg, ${colors[index % colors.length]}, ${colors[(index + 1) % colors.length]})`;
    });
});

// Scroll Progress Bar
function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;
    const scrollBar = document.querySelector('.scroll-progress');
    
    if (scrollBar) {
        scrollBar.style.width = (scrollPercent * 100) + '%';
    }
}

window.addEventListener('scroll', updateScrollProgress);

// Log page load time for performance monitoring
window.addEventListener('load', () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page loaded in:', pageLoadTime, 'ms');
});

// Prevent form submission if empty
document.addEventListener('submit', (e) => {
    const form = e.target;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#e91e63';
            input.focus();
        }
    });
});

// Add console message
console.log('%c🚀 She Can Foundation Website', 
    'color: #e91e63; font-size: 16px; font-weight: bold;');
console.log('%cEmpowering Women, Changing Futures', 
    'color: #9c27b0; font-size: 12px;');
console.log('%c✓ Dark mode system initialized', 
    'color: #4caf50; font-size: 12px;');

// Testimonial Cards Interaction
const testimonialCards = document.querySelectorAll('.testimonial-card');
testimonialCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.addEventListener('mouseenter', function() {
        testimonialCards.forEach(c => c.style.opacity = '0.7');
        this.style.opacity = '1';
    });
    card.addEventListener('mouseleave', function() {
        testimonialCards.forEach(c => c.style.opacity = '1');
    });
});

