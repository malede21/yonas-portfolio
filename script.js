
/* ==========================================
   YONAS HABITIE MALEDE - PORTFOLIO
   MAIN JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. PRELOADER
    // ======================================

    const preloader = document.getElementById("preloader");

    function hidePreloader() {
        if (preloader) {
            preloader.classList.add("hide");
        }
    }

    window.addEventListener("load", hidePreloader);

    // Fallback if page loading takes too long
    setTimeout(hidePreloader, 2500);


    // ======================================
    // 2. MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navMenu.classList.toggle("open");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

    }

    // Close navigation after selecting a section

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // ======================================
    // 3. DARK AND LIGHT MODE
    // ======================================

    const themeToggle = document.getElementById("theme-toggle");

    const savedTheme = localStorage.getItem("portfolio-theme");

    function updateThemeIcon() {

        if (!themeToggle) return;

        if (document.body.classList.contains("dark-mode")) {

            themeToggle.textContent = "☀️";

        } else {

            themeToggle.textContent = "🌙";

        }

    }

    // Restore saved theme

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

    } else {

        document.body.classList.remove("dark-mode");

    }

    updateThemeIcon();

    // Change theme when button is clicked

    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("dark-mode");

            const isDark = document.body.classList.contains("dark-mode");

            localStorage.setItem(
                "portfolio-theme",
                isDark ? "dark" : "light"
            );

            updateThemeIcon();

        });

    }


    // ======================================
    // 4. AUTOMATIC CURRENT YEAR
    // ======================================

    const currentYear = document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    // ======================================
    // 5. BACK TO TOP BUTTON
    // ======================================

    const backToTop = document.getElementById("back-to-top");

    function handleScroll() {

        if (backToTop) {

            if (window.scrollY > 400) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        }

    }

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        });

    }


    // ======================================
    // 6. ACTIVE NAVIGATION LINKS
    // ======================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    // ======================================
    // 7. SCROLL REVEAL ANIMATIONS
    // ======================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-grid, .education-card, " +
        ".skill-card, .project-card, .certificate-card, " +
        ".experience-card, .contact-grid"
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );

        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    // ======================================
    // 8. CONTACT FORM
    // ======================================

    const contactForm = document.getElementById("contact-form");

    const formStatus = document.getElementById("form-status");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document
                .getElementById("contact-name")
                .value.trim();

            const email = document
                .getElementById("contact-email")
                .value.trim();

            const subject = document
                .getElementById("contact-subject")
                .value.trim();

            const message = document
                .getElementById("contact-message")
                .value.trim();


            // Check empty fields

            if (!name || !email || !subject || !message) {

                formStatus.textContent =
                    "Please complete all fields.";

                return;

            }


            // Check email format

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                formStatus.textContent =
                    "Please enter a valid email address.";

                return;

            }


            // Prepare an email

            const emailSubject = encodeURIComponent(subject);

            const emailBody = encodeURIComponent(

                "Hello Yonas,\n\n" +

                "Name: " + name + "\n" +

                "Email: " + email + "\n\n" +

                "Message:\n" + message

            );

            const mailtoLink =

                "mailto:yonashabitie7@gmail.com" +

                "?subject=" + emailSubject +

                "&body=" + emailBody;


            formStatus.textContent =
                "Opening your email application...";


            // Open the user's email application

            window.location.href = mailtoLink;

        });

    }


    // ======================================
    // 9. CLOSE MOBILE MENU ON OUTSIDE CLICK
    // ======================================

    document.addEventListener("click", function (event) {

        if (!navMenu || !menuToggle) return;

        const clickedInsideMenu = navMenu.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navMenu.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    // ======================================
    // 10. IMAGE FALLBACK
    // ======================================

    const profileImages = document.querySelectorAll(
        ".profile-circle img, .about-image img"
    );

    profileImages.forEach(function (image) {

        image.addEventListener("error", function () {

            image.style.display = "none";

            const placeholder = image.nextElementSibling;

            if (placeholder) {

                placeholder.style.display = "flex";

            }

        });

    });


    // ======================================
    // 11. CONSOLE MESSAGE
    // ======================================

    console.log(
        "Yonas Habitie Malede Portfolio loaded successfully!"
    );

});
