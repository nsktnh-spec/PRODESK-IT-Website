
/* =========================================================
   PRODESK IT - COMPLETE JAVASCRIPT
   Theme Toggle | Mobile Menu | Navigation | Footer Year
   ========================================================= */


/* ================= 1. ELEMENT SELECTION ================= */

const body = document.body;

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const currentYear = document.getElementById("current-year");

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);


/* ================= 2. THEME MANAGEMENT ================= */

// Get previously saved theme.
// If no theme is saved, use dark theme.

const savedTheme = localStorage.getItem("prodesk-theme");

const initialTheme =
    savedTheme === "theme-light" ? "theme-light" : "theme-dark";


/* Apply theme */

function applyTheme(theme) {

    body.classList.remove("theme-light", "theme-dark");

    body.classList.add(theme);

    // Change theme icon.

    if (themeIcon) {

        themeIcon.textContent =
            theme === "theme-light" ? "☾" : "☼";

    }

    // Update button accessibility label.

    if (themeToggle) {

        themeToggle.setAttribute(
            "aria-label",
            theme === "theme-light"
                ? "Switch to dark theme"
                : "Switch to light theme"
        );

    }

    // Save theme preference.

    localStorage.setItem("prodesk-theme", theme);

}


// Apply saved theme when page loads.

applyTheme(initialTheme);


/* ================= 3. THEME TOGGLE ================= */

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const isDark = body.classList.contains("theme-dark");

        const newTheme = isDark
            ? "theme-light"
            : "theme-dark";

        applyTheme(newTheme);

    });

}


/* ================= 4. MOBILE MENU ================= */

// Open and close mobile navigation menu.

function closeMobileMenu() {

    if (!menuToggle || !navLinks) {
        return;
    }

    navLinks.classList.remove("active");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

}


// Toggle mobile menu when button is clicked.

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });

}


/* ================= 5. CLOSE MENU AFTER NAVIGATION ================= */

// Close the mobile menu after selecting a navigation link.

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        closeMobileMenu();

    });

});


/* ================= 6. CLOSE MENU WHEN CLICKING OUTSIDE ================= */

document.addEventListener("click", function (event) {

    if (!menuToggle || !navLinks) {
        return;
    }

    const clickedInsideMenu = navLinks.contains(event.target);

    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

        closeMobileMenu();

    }

});


/* ================= 7. CLOSE MENU WITH ESCAPE KEY ================= */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMobileMenu();

    }

});


/* ================= 8. RESPONSIVE MENU RESET ================= */

// Close the mobile menu when switching to desktop width.

window.addEventListener("resize", function () {

    if (window.innerWidth > 850) {

        closeMobileMenu();

    }

});


/* ================= 9. NAVBAR SCROLL EFFECT ================= */

const siteHeader = document.querySelector(".site-header");

function updateNavbar() {

    if (!siteHeader) {
        return;
    }

    if (window.scrollY > 30) {

        siteHeader.classList.add("scrolled");

    } else {

        siteHeader.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

// Apply correct navbar state on initial page load.

updateNavbar();


/* ================= 10. FOOTER CURRENT YEAR ================= */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* ================= 11. CONTACT NAVIGATION ================= */

// All contact buttons use their HTML href attributes.
// Native anchor navigation scrolls to the requested section.
// No forced redirection to the footer is added.

document.querySelectorAll('a[href="#contact-details"]').forEach(
    function (link) {

        link.addEventListener("click", function () {

            closeMobileMenu();

        });

    }
);


/* ================= 12. PAGE INITIALIZATION ================= */

document.addEventListener("DOMContentLoaded", function () {

    updateNavbar();

    closeMobileMenu();

});
