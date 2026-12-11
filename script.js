

const aboutCards = document.querySelectorAll(".about-card");

const interestModal = document.getElementById("interestModal");
const interestModalBody = document.getElementById("interestModalBody");
const closeInterest = document.getElementById("closeInterest");

const previousInterest = document.getElementById("previousInterest");
const nextInterest = document.getElementById("nextInterest");
const interestCounter = document.getElementById("interestCounter");

let currentSlides = [];
let currentSlideIndex = 0;



function showInterestSlide() {

    if (currentSlides.length === 0) return;

    currentSlides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    currentSlides[currentSlideIndex].classList.add("active");

    interestCounter.textContent =
        (currentSlideIndex + 1) + " / " + currentSlides.length;

}


aboutCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const target = card.dataset.target;
        const selectedPanel = document.getElementById(target);

        if (!selectedPanel) return;

        interestModalBody.innerHTML = selectedPanel.innerHTML;

        currentSlides = interestModalBody.querySelectorAll(".interest-slide");
        currentSlideIndex = 0;

        if (currentSlides.length > 0) {
            showInterestSlide();
        }

        interestModal.classList.add("show");

    });

});



nextInterest.addEventListener("click", function() {

    if (currentSlides.length === 0) return;

    if (currentSlideIndex < currentSlides.length - 1) {
        currentSlideIndex++;
    } else {
        currentSlideIndex = 0;
    }

    showInterestSlide();

});



previousInterest.addEventListener("click", function() {

    if (currentSlides.length === 0) return;

    if (currentSlideIndex > 0) {
        currentSlideIndex--;
    } else {
        currentSlideIndex = currentSlides.length - 1;
    }

    showInterestSlide();

});



closeInterest.addEventListener("click", function() {
    interestModal.classList.remove("show");
});



interestModal.addEventListener("click", function(event) {

    if (event.target === interestModal) {
        interestModal.classList.remove("show");
    }

});


const galleryCards = document.querySelectorAll(".gallery-card");

const galleryModal = document.getElementById("galleryModal");
const galleryModalBody = document.getElementById("galleryModalBody");
const closeGallery = document.getElementById("closeGallery");


galleryCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const target = card.dataset.target;
        const selectedGallery = document.getElementById(target);

        if (!selectedGallery) {
            console.log("Gallery not found:", target);
            return;
        }

        galleryModalBody.innerHTML = selectedGallery.innerHTML;

        galleryModal.classList.add("show");

        galleryModal.querySelector(".gallery-modal-content").scrollTop = 0;

    });

});


closeGallery.addEventListener("click", function() {
    galleryModal.classList.remove("show");
});


galleryModal.addEventListener("click", function(event) {
    if (event.target === galleryModal) {
        galleryModal.classList.remove("show");
    }
});


document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        galleryModal.classList.remove("show");
    }
});



const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

if (bgMusic && musicToggle) {


    function updateMusicButton() {
        if (bgMusic.paused) {
            musicToggle.textContent = "🎵 Play Music";
        } else {
            musicToggle.textContent = "⏸ Pause Music";
        }
    }


    bgMusic.play()
        .then(function() {
            updateMusicButton();
        })
        .catch(function() {
            updateMusicButton();
        });

   
    document.addEventListener("pointerdown", function startMusic(event) {

        if (event.target === musicToggle || musicToggle.contains(event.target)) {
            return;
        }

        if (bgMusic.paused) {
            bgMusic.play()
                .then(updateMusicButton)
                .catch(function(error) {
                    console.log("Music playback was blocked:", error);
                });
        }

    }, { once: true });


    musicToggle.addEventListener("click", function() {

        if (bgMusic.paused) {
            bgMusic.play()
                .then(updateMusicButton)
                .catch(function(error) {
                    console.log("Music playback failed:", error);
                });
        } else {
            bgMusic.pause();
            updateMusicButton();
        }

    });

    bgMusic.addEventListener("play", updateMusicButton);
    bgMusic.addEventListener("pause", updateMusicButton);
}