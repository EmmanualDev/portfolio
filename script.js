/* =========================
   1. COPYRIGHT YEAR
========================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================
   2. ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll(
    "#skills, #projects, #contact"
);

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* =========================
   3. PROJECT DEMO VIDEOS
========================= */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    const demoButton = card.querySelector(".demo-button");
    const thumbnail = card.querySelector(".project-thumbnail");
    const video = card.querySelector(".project-video");

    // Check that the required elements exist
    if (!demoButton || !thumbnail || !video) {
        return;
    }

    demoButton.addEventListener("click", () => {

        // Hide the thumbnail
        thumbnail.style.display = "none";

        // Display the video
        video.hidden = false;

        // Hide the Watch Demo button
        demoButton.style.display = "none";

        // Start playing the video
        video.play().catch(error => {
            console.error("Video playback failed:", error);
        });

    });

});
