// ==========================
// MOBILE NAVIGATION
// ==========================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });
}


// ==========================
// CLOSE MENU AFTER CLICKING
// ==========================

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// ==========================
// SCROLL ANIMATION
// ==========================

const cards = document.querySelectorAll(
    ".project-card, .education-card, .resume-content"
);

function showCards() {

    cards.forEach(function (card) {

        const position = card.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {

            card.classList.add("show");

        }

    });

}

window.addEventListener("scroll", showCards);

showCards();


// ==========================
// RESUME DOWNLOAD MESSAGE
// ==========================

const resumeBtn = document.querySelector(".resume-btn");

if (resumeBtn) {

    resumeBtn.addEventListener("click", function () {

        alert("Your resume download will start shortly.");

    });

}