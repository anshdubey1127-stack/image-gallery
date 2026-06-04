const images = document.querySelectorAll(".gallery img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

/* Open Lightbox */

images.forEach((img, index) => {

    img.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.style.display = "flex";
    });

});

/* Show Current Image */

function showImage(){
    lightboxImg.src = images[currentIndex].src;
}

/* Close Lightbox */

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

/* Next Image */

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    showImage();
});

/* Previous Image */

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    showImage();
});

/* Filters */

const filterButtons = document.querySelectorAll(".filters button");
const galleryImages = document.querySelectorAll(".gallery .image");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.querySelector(".filters .active")
        .classList.remove("active");

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        galleryImages.forEach(image => {

            if(filter === "all" || image.classList.contains(filter)){
                image.style.display = "block";
            }
            else{
                image.style.display = "none";
            }

        });

    });

});