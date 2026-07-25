window.addEventListener("load", initSliders);
window.addEventListener("resize", debounce(initSliders, 200));

let sliderStates = [];

function initSliders() {
    sliderStates = [];

    let containers = document.querySelectorAll(".movies");

    containers.forEach((container) => {
        let slider = container.querySelector(".slider");
        let left = container.querySelector(".swiper-left");
        let right = container.querySelector(".swiper-right");

        if (!slider || !left || !right || !slider.children.length) return;

        let style = window.getComputedStyle(slider);
        let gap = parseInt(style.columnGap || style.gap || 0) || 0;
        let slideWidth = slider.children[0].offsetWidth + gap;
        let totalSlides = slider.children.length;
        let visibleSlides = Math.max(1, Math.floor(container.offsetWidth / slideWidth));
        let maxSlide = Math.max(0, totalSlides - visibleSlides);

        let state = { slider, currentSlide: 0, slideWidth, maxSlide };
        sliderStates.push(state);

        // Reset position on resize/reinit
        slider.style.transform = "translateX(0px)";

        // Avoid stacking duplicate listeners on resize by cloning buttons
        let newRight = right.cloneNode(true);
        right.replaceWith(newRight);
        let newLeft = left.cloneNode(true);
        left.replaceWith(newLeft);

        newRight.addEventListener("click", () => {
            if (state.currentSlide < state.maxSlide) {
                state.currentSlide++;
                state.slider.style.transform = `translateX(-${state.currentSlide * state.slideWidth}px)`;
            }
        });

        newLeft.addEventListener("click", () => {
            if (state.currentSlide > 0) {
                state.currentSlide--;
                state.slider.style.transform = `translateX(-${state.currentSlide * state.slideWidth}px)`;
            }
        });
    });
}

function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// Optional hover-preview card (see style.css .card comment).
// Wires up automatically if a .card element with #movie-card exists on the page.
let previewCard = document.getElementById("movie-card");
if (previewCard) {
    let previewVideo = previewCard.querySelector("video");
    let previewImg = previewCard.querySelector("img");

    previewCard.addEventListener("mouseenter", function () {
        this._hoverTimeout = setTimeout(function () {
            if (previewImg) previewImg.style.opacity = 0;
            if (previewVideo) previewVideo.play();
        }, 1500);
    });

    previewCard.addEventListener("mouseleave", function () {
        clearTimeout(this._hoverTimeout);
        if (previewVideo) {
            previewVideo.pause();
            previewVideo.currentTime = 0;
        }
        if (previewImg) previewImg.style.opacity = 1;
    });
}