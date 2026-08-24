// ------------------------------------
// Select Elements
// ------------------------------------

const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");


// ------------------------------------
// Store Visible Images
// ------------------------------------

let visibleImages = [];
let currentIndex = 0;


// ------------------------------------
// Update Visible Images
// ------------------------------------

function updateVisibleImages() {

    visibleImages = [];

    galleryItems.forEach(item => {

        if (item.style.display !== "none") {

            const image = item.querySelector("img");

            visibleImages.push(image);

        }

    });

}


// ------------------------------------
// Open Lightbox
// ------------------------------------

function openLightbox(index) {

    updateVisibleImages();

    currentIndex = index;

    lightboxImage.src = visibleImages[currentIndex].src;
    lightboxImage.alt = visibleImages[currentIndex].alt;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";
}


// ------------------------------------
// Close Lightbox
// ------------------------------------

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "auto";
}


// ------------------------------------
// Show Previous Image
// ------------------------------------

function showPrevious() {

    if (visibleImages.length === 0) {
        return;
    }

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    lightboxImage.src = visibleImages[currentIndex].src;
    lightboxImage.alt = visibleImages[currentIndex].alt;
}


// ------------------------------------
// Show Next Image
// ------------------------------------

function showNext() {

    if (visibleImages.length === 0) {
        return;
    }

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    lightboxImage.src = visibleImages[currentIndex].src;
    lightboxImage.alt = visibleImages[currentIndex].alt;
}


// ------------------------------------
// Gallery Image Click
// ------------------------------------

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        updateVisibleImages();

        const image = item.querySelector("img");

        currentIndex = visibleImages.indexOf(image);

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


// ------------------------------------
// Close Button
// ------------------------------------

closeBtn.addEventListener("click", closeLightbox);


// ------------------------------------
// Previous Button
// ------------------------------------

prevBtn.addEventListener("click", showPrevious);


// ------------------------------------
// Next Button
// ------------------------------------

nextBtn.addEventListener("click", showNext);


// ------------------------------------
// Close When Clicking Background
// ------------------------------------

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// ------------------------------------
// Keyboard Navigation
// ------------------------------------

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowLeft") {
        showPrevious();
    }

    if (event.key === "ArrowRight") {
        showNext();
    }

});


// ------------------------------------
// Category Filtering
// ------------------------------------

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class
        button.classList.add("active");

        const category = button.dataset.category;

        galleryItems.forEach(item => {

            const itemCategory = item.dataset.category;

            if (
                category === "all" ||
                category === itemCategory
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

        updateVisibleImages();

    });

});