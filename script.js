let slideIndex = 0;
let slides = document.getElementsByClassName("slide");
let slideshowStarted = false;

function showSlides() {
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 3000); // schimbă imaginea la 3 secunde
}

document.getElementById("monitorizare").addEventListener("dblclick", function () {
    if (!slideshowStarted) {
        slideshowStarted = true;
        showSlides();
    }
});
