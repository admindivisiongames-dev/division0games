// Homepage menu and game search interactions

const menuButton = document.querySelector(".menu");
const menuOverlay = document.querySelector("#menu-overlay");
const searchButton = document.querySelector(".search-svg");
const searchOverlay = document.querySelector("#search-overlay");
const searchInput = document.querySelector("#division-search");
const searchResults = document.querySelector("#search-results");

function openOverlay(overlay, button) {
    if (!overlay) return;
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    if (button) button.setAttribute("aria-expanded", "true");
}

function closeOverlay(overlay, button) {
    if (!overlay) return;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    if (button) button.setAttribute("aria-expanded", "false");
}

if (menuButton && menuOverlay) {
    menuButton.addEventListener("click", function () {
        openOverlay(menuOverlay, menuButton);
    });
    menuOverlay.querySelectorAll("[data-close-menu]").forEach(function (item) {
        item.addEventListener("click", function () {
            closeOverlay(menuOverlay, menuButton);
        });
    });
}

if (searchButton && searchOverlay) {
    searchButton.addEventListener("click", function () {
        openOverlay(searchOverlay, searchButton);
        if (searchInput) searchInput.focus();
    });
    searchOverlay.querySelectorAll("[data-close-search]").forEach(function (item) {
        item.addEventListener("click", function () {
            closeOverlay(searchOverlay, searchButton);
        });
    });
}

function searchGames(value) {
    if (!searchResults) return;
    const searchTerm = value.trim().toLowerCase();
    const games = Array.from(document.querySelectorAll(".game-card"));
    searchResults.innerHTML = "";

    if (!searchTerm) {
        searchResults.innerHTML = "<span>Start typing to find a game.</span>";
        return;
    }

    const matches = games.filter(function (game) {
        const gameName = game.querySelector(".game-name");
        const image = game.querySelector("img");
        const title = gameName ? gameName.textContent : image ? image.alt : "";
        return title.toLowerCase().includes(searchTerm);
    });

    if (matches.length === 0) {
        searchResults.innerHTML = "<span>No games found. Try another title.</span>";
        return;
    }

    matches.forEach(function (game) {
        const gameName = game.querySelector(".game-name");
        const image = game.querySelector("img");
        const title = gameName ? gameName.textContent.trim() : image ? image.alt : "Game";
        const result = document.createElement("a");
        result.className = "search-result";
        result.href = game.href;
        result.innerHTML = "<span></span><small>Play game →</small>";
        result.querySelector("span").textContent = title;
        result.addEventListener("click", function () {
            closeOverlay(searchOverlay, searchButton);
        });
        searchResults.appendChild(result);
    });
}

if (searchInput) {
    searchInput.addEventListener("input", function () {
        searchGames(searchInput.value);
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeOverlay(menuOverlay, menuButton);
        closeOverlay(searchOverlay, searchButton);
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openOverlay(searchOverlay, searchButton);
        if (searchInput) searchInput.focus();
    }
});


// Keep catalogue sections out of the way until games are added.
document.querySelectorAll(".game-catig").forEach(function (section) {
    const cards = section.querySelectorAll(".game-card");
    if (cards.length === 0) section.hidden = true;
});
