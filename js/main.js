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

// Carousel Configuration - Season 1 and Season 2
// Add images to the arrays below. Format: 'folder/image.png'
const carouselSeasons = {
    S1: [
        'S1/s1-1.png',
        'S1/s1-2.png',
        'S1/s1-3.png',
        'S1/s1-4.png',
        'S1/s1-5.png',
        'S1/s1-6.jpg',
        'S1/s1-7.png',
        'S1/s1-8.png',
        'S1/s1-9.png',
        'S1/s1-10.png'
    ],
    S2: [
    ]
};

let currentSeason = 'S1';
let slideInterval;

function buildCarousel(season) {
    const carousel = document.querySelector('.carousel');
    const images = carouselSeasons[season];
    
    if (!carousel || !images || images.length === 0) return;
    
    // Remove existing slides (keep arrows, dots container, and toggle)
    const existingSlides = carousel.querySelectorAll('.carousel-slide');
    existingSlides.forEach(slide => slide.remove());
    
    const existingDots = carousel.querySelectorAll('.carousel-dot');
    existingDots.forEach(dot => dot.remove());
    
    // Update active season button
    document.querySelectorAll('.season-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.season === season);
    });
    
    // Build slides and dots
    images.forEach((imgPath, index) => {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide' + (index === 0 ? ' active' : '');
        slide.innerHTML = `
            <div class="slide-blur-bg" style="background-image: url('${imgPath}');"></div>
            <img class="slide-main-img" src="${imgPath}" alt="Minecraft Build">
        `;
        carousel.insertBefore(slide, carousel.querySelector('.carousel-arrow'));
        
        const dotsContainer = carousel.querySelector('.carousel-dots');
        const dot = document.createElement('span');
        dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
        dot.onclick = () => goToSlide(index);
        dotsContainer.appendChild(dot);
    });
    
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    
    window.showSlide = function(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        currentSlide = index;
        if (currentSlide >= slides.length) currentSlide = 0;
        if (currentSlide < 0) currentSlide = slides.length - 1;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    };
    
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
    
    resetSlideInterval();
}

function switchSeason(season) {
    if (season === currentSeason) return;
    currentSeason = season;
    clearInterval(slideInterval);
    buildCarousel(season);
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    
    const carousel = document.querySelector('.carousel');
    if (!carousel) return;
    
    // Create season toggle container
    const toggle = document.createElement('div');
    toggle.className = 'season-toggle';
    toggle.innerHTML = `
        <button class="season-btn active" data-season="S1" onclick="switchSeason('S1')">S1</button>
        <button class="season-btn" data-season="S2" onclick="switchSeason('S2')">S2</button>
    `;
    carousel.appendChild(toggle);
    
    // Build initial carousel
    buildCarousel(currentSeason);
});

// Map button click (redirects to BlueMap)
document.getElementById('mapBtn')?.addEventListener('click', function(e) {
    e.preventDefault();
    window.open('http://nekocraft.minecraft.horse:25583/', '_blank');
});

// Console welcome message
console.log('%c Welcome to Nekocraft! ', 
    'background: #3a3a3a; color: #f5c842; font-size: 16px; padding: 10px; border: 2px solid #4a7c3f;'
);