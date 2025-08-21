
// Hero Carousel
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.carousel');
    if (!carousel) return;
    
    const inner = carousel.querySelector('.carousel-inner');
    const items = carousel.querySelectorAll('.carousel-item');
    const prevBtn = carousel.querySelector('.prev');
    const nextBtn = carousel.querySelector('.next');
    const indicatorsContainer = carousel.querySelector('.carousel-indicators');
    
    let currentIndex = 0;
    let intervalId;
    const intervalDuration = 5000; // 5 seconds
    
    // Create indicators
    items.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(indicator);
    });
    
    const indicators = carousel.querySelectorAll('.indicator');
    
    // Start autoplay
    startAutoplay();
    
    // Go to specific slide
    function goToSlide(index) {
        // Wrap around if at ends
        if (index >= items.length) {
            index = 0;
        } else if (index < 0) {
            index = items.length - 1;
        }
        
        // Update active classes
        items[currentIndex].classList.remove('active');
        indicators[currentIndex].classList.remove('active');
        
        currentIndex = index;
        
        items[currentIndex].classList.add('active');
        indicators[currentIndex].classList.add('active');
        
        // Reset autoplay timer
        resetAutoplay();
    }
    
    // Next slide
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }
    
    // Previous slide
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }
    
    // Start autoplay
    function startAutoplay() {
        intervalId = setInterval(nextSlide, intervalDuration);
    }
    
    // Reset autoplay timer
    function resetAutoplay() {
        clearInterval(intervalId);
        startAutoplay();
    }
    
    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
    });
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
    });
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        clearInterval(intervalId);
    });
    
    carousel.addEventListener('mouseleave', () => {
        startAutoplay();
    });
    
    // Touch events for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        clearInterval(intervalId);
    }, {passive: true});
    
    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoplay();
    }, {passive: true});
    
    function handleSwipe() {
        const threshold = 50;
        
        if (touchEndX < touchStartX - threshold) {
            nextSlide();
        } else if (touchEndX > touchStartX + threshold) {
            prevSlide();
        }
    }
});

// Testimonials Slider
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.testimonials-slider');
    if (!slider) return;
    
    const cards = slider.querySelectorAll('.testimonial-card');
    const indicatorsContainer = slider.querySelector('.testimonial-indicators');
    
    let currentIndex = 0;
    let intervalId;
    const intervalDuration = 8000; // 8 seconds
    
    // Create indicators
    cards.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToTestimonial(index));
        indicatorsContainer.appendChild(indicator);
    });
    
    const indicators = slider.querySelectorAll('.indicator');
    
    // Start autoplay
    startTestimonialAutoplay();
    
    // Go to specific testimonial
    function goToTestimonial(index) {
        // Wrap around if at ends
        if (index >= cards.length) {
            index = 0;
        } else if (index < 0) {
            index = cards.length - 1;
        }
        
        // Update active classes
        cards[currentIndex].classList.remove('active');
        indicators[currentIndex].classList.remove('active');
        
        currentIndex = index;
        
        cards[currentIndex].classList.add('active');
        indicators[currentIndex].classList.add('active');
        
        // Reset autoplay timer
        resetTestimonialAutoplay();
    }
    
    // Next testimonial
    function nextTestimonial() {
        goToTestimonial(currentIndex + 1);
    }
    
    // Start autoplay
    function startTestimonialAutoplay() {
        intervalId = setInterval(nextTestimonial, intervalDuration);
    }
    
    // Reset autoplay timer
    function resetTestimonialAutoplay() {
        clearInterval(intervalId);
        startTestimonialAutoplay();
    }
    
    // Pause on hover
    slider.addEventListener('mouseenter', () => {
        clearInterval(intervalId);
    });
    
    slider.addEventListener('mouseleave', () => {
        startTestimonialAutoplay();
    });
});