/* =========================================================
   ANUSUYA S — DATA ANALYST PORTFOLIO
   Main JavaScript
   ========================================================= */


/* =========================================================
   MOBILE MENU
   ========================================================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");


menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


/* =========================================================
   CLOSE MOBILE MENU AFTER CLICKING A LINK
   ========================================================= */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


/* =========================================================
   ACTIVE NAVIGATION LINK
   ========================================================= */

const sections = document.querySelectorAll("section[id]");


function updateActiveLink() {

    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-link[href="#${sectionId}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}


window.addEventListener("scroll", updateActiveLink);


/* =========================================================
   HEADER BACKGROUND ON SCROLL
   ========================================================= */

const header = document.querySelector(".header");


function updateHeader() {

    if (window.scrollY > 40) {

        header.style.background =
            "rgba(3, 9, 18, 0.94)";

        header.style.boxShadow =
            "0 8px 30px rgba(0, 0, 0, 0.18)";

    } else {

        header.style.background =
            "rgba(4, 10, 20, 0.82)";

        header.style.boxShadow = "none";

    }

}


window.addEventListener("scroll", updateHeader);


/* =========================================================
   PROJECT CASE STUDIES
   ========================================================= */

function toggleCaseStudy(id, button) {

    const caseStudy = document.getElementById(id);

    if (!caseStudy) {
        return;
    }

    const isOpen =
        caseStudy.classList.contains("open");


    /* Close all other case studies */

    document.querySelectorAll(".case-study")
        .forEach(item => {

            item.classList.remove("open");

        });


    document.querySelectorAll(".case-study-button")
        .forEach(item => {

            item.textContent =
                "View Case Study →";

        });


    /* Open selected case study */

    if (!isOpen) {

        caseStudy.classList.add("open");

        button.textContent =
            "Hide Case Study ↑";

        setTimeout(() => {

            caseStudy.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

        }, 100);

    }

}


/* =========================================================
   INITIALIZE
   ========================================================= */

updateActiveLink();
updateHeader();