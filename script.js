 // Automatically update copyright year

        document.getElementById("year").textContent =
            new Date().getFullYear();


        // Highlight active navigation link while scrolling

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



    document.querySelectorAll('.project-preview').forEach(preview => {
        const thumbnail = preview.querySelector('.project-thumbnail');
        const video = preview.querySelector('.project-video');

        thumbnail.addEventListener('click', () => {
            thumbnail.style.display = 'none';
            video.style.display = 'block';
        });
});