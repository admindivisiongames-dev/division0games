// Header menu
const menuToggle = document.querySelector(".menu-toggle");
const header = document.querySelector(".header");

if (menuToggle && header) {
    menuToggle.addEventListener("click", function () {
        const menuIsOpen = header.classList.toggle("nav-open");

        menuToggle.setAttribute("aria-expanded", menuIsOpen);
        menuToggle.setAttribute("aria-label", menuIsOpen ? "Close menu" : "Open menu");
    });

    document.addEventListener("click", function (event) {
        if (!header.contains(event.target)) {
            header.classList.remove("nav-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            header.classList.remove("nav-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        }
    });
}

// Search form is ready for the game search feature.
const searchForm = document.querySelector(".header-search");

if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
    });
}