// Nekocraft Server Website JavaScript

// Smooth scroll for navigation links
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const navHeight = document.querySelector('.nav-container').offsetHeight;
                    const targetPosition = target.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Carousel Configuration
// Add or remove images from this array to update the carousel
const carouselImages = [
];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    
    // Initialize carousel
    const carousel = document.querySelector('.carousel');
    
    if (carousel && carouselImages.length > 0) {
        let currentSlide = 0;
        let slideInterval;
        
        // Define navigation functions first (before creating dots)
        function showSlide(index) {
            const slides = document.querySelectorAll('.carousel-slide');
            const dots = document.querySelectorAll('.carousel-dot');
            
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            currentSlide = index;
            if (currentSlide >= slides.length) currentSlide = 0;
            if (currentSlide < 0) currentSlide = slides.length - 1;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }
        
        window.changeSlide = function(direction) {
            showSlide(currentSlide + direction);
            resetSlideInterval();
        };
        
        window.goToSlide = function(index) {
            showSlide(index);
            resetSlideInterval();
        };
        
        function resetSlideInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(() => {
                changeSlide(1);
            }, 5000);
        }
        
        // Dynamically build carousel slides and dots
        carouselImages.forEach((imgPath, index) => {
            // Create slide
            const slide = document.createElement('div');
            slide.className = 'carousel-slide' + (index === 0 ? ' active' : '');
            slide.innerHTML = `
                <div class="slide-blur-bg" style="background-image: url('${imgPath}');"></div>
                <img class="slide-main-img" src="${imgPath}" alt="Minecraft Build">
            `;
            carousel.insertBefore(slide, carousel.querySelector('.carousel-arrow'));
            
            // Create dot
            const dotsContainer = carousel.querySelector('.carousel-dots');
            const dot = document.createElement('span');
            dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
            dot.onclick = () => goToSlide(index);
            dotsContainer.appendChild(dot);
        });
        
        // Auto-advance slides
        slideInterval = setInterval(() => {
            changeSlide(1);
        }, 5000);
    }
});

// Example: Map button click (redirects to BlueMap)
document.getElementById('mapBtn')?.addEventListener('click', function(e) {
    e.preventDefault();
    // Replace with actual BlueMap URL
    const blueMapURL = 'https://bluecolored.de/bluemap';
    window.open(blueMapURL, '_blank');
});

// Console welcome message
console.log('%c Welcome to Nekocraft! ', 
    'background: #3a3a3a; color: #f5c842; font-size: 16px; padding: 10px; border: 2px solid #4a7c3f;'
);