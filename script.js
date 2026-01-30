document.addEventListener('DOMContentLoaded', () => {
    // Slider Logic
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;

    function showSlide(index) {
        // Reset all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // Set active slide
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    // Event Listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    // Auto Play
    function startTimer() {
        slideInterval = setInterval(nextSlide, 8000); // 8 seconds per slide
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    startTimer();

    // Scroll Button Interaction (Optional extra smoothness or logic)
    const scrollBtn = document.querySelector('.scroll-circle');
    scrollBtn.addEventListener('click', () => {
        // Smooth scroll to next section (if exists)
        window.scrollBy({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
});
