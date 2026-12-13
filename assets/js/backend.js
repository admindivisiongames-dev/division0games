// Shared Division backend features.
// Keep page structure in HTML. This file only connects forms and loads database data.

const divisionDB = window.divisionSupabase;

function showBackendMessage(form, message, isError) {
    let status = form.querySelector(".backend-message");

    if (!status) {
        status = document.createElement("p");
        status.className = "backend-message";
        status.setAttribute("role", "status");
        form.appendChild(status);
    }

    status.textContent = message;
    status.style.color = isError ? "#ff8585" : "#8eb8f5";
}

async function getDivisionUser() {
    const { data: { user } } = await divisionDB.auth.getUser();
    return user;
}

// Load published games into the existing catalogue sections.
async function loadDivisionGames() {
    const { data: games, error } = await divisionDB
        .from("games")
        .select("id, title, category, image_url, is_hot, featured, popular, recommended, published")
        .eq("published", true)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Could not load Division games:", error.message);
        return;
    }

    const sections = [
        { selector: ".hot-games .display-catig-games", filter: game => game.is_hot },
        { selector: ".featured-games .display-catig-games", filter: game => game.featured },
        { selector: ".trending-games .display-catig-games", filter: game => game.popular },
        { selector: ".action-games .display-catig-games", filter: game => game.category.toLowerCase().includes("action") },
        { selector: ".driving-games .display-catig-games", filter: game => game.category.toLowerCase().includes("driv") }
    ];

    sections.forEach(function (section) {
        const container = document.querySelector(section.selector);
        if (!container) return;

        const matchingGames = games.filter(section.filter);
        container.innerHTML = "";

        matchingGames.forEach(function (game) {
            const card = document.createElement("a");
            card.className = "game-card";
            card.href = "game.html?id=" + encodeURIComponent(game.id);
            card.setAttribute("aria-label", "Play " + game.title);

            const image = document.createElement("img");
            image.src = game.image_url || "assets/images/Pako Highway.webp";
            image.alt = game.title;
            image.loading = "lazy";

            const name = document.createElement("div");
            name.className = "game-name";
            name.textContent = game.title;

            card.append(image, name);
            container.appendChild(card);
        });

        const sectionElement = container.closest(".game-catig");
        if (sectionElement) sectionElement.hidden = matchingGames.length === 0;
    });
}

// Email and password login.
const loginForm = document.querySelector("[data-login-form]");
if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = loginForm.querySelector("#email").value.trim();
        const password = loginForm.querySelector("#password").value;
        const button = loginForm.querySelector("[type='submit']");
        button.disabled = true;

        const { error } = await divisionDB.auth.signInWithPassword({ email, password });

        button.disabled = false;

        if (error) {
            showBackendMessage(loginForm, error.message, true);
            return;
        }

        window.location.href = "index.html";
    });
}

// Create account. The existing database trigger creates the profile row.
const signupForm = document.querySelector("[data-signup-form]");
if (signupForm) {
    signupForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const username = signupForm.querySelector("#username").value.trim();
        const email = signupForm.querySelector("#email").value.trim();
        const password = signupForm.querySelector("#password").value;
        const button = signupForm.querySelector("[type='submit']");
        button.disabled = true;

        const { data, error } = await divisionDB.auth.signUp({
            email,
            password,
            options: {
                data: { username: username }
            }
        });

        button.disabled = false;

        if (error) {
            showBackendMessage(signupForm, error.message, true);
            return;
        }

        if (data.session) {
            window.location.href = "index.html";
        } else {
            showBackendMessage(signupForm, "Check your email to confirm your Division account.", false);
        }
    });
}

// Google sign-in uses the provider configured in Supabase Auth.
document.querySelectorAll("[data-google-login]").forEach(function (button) {
    button.addEventListener("click", async function () {
        const { error } = await divisionDB.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: window.location.origin + "/index.html" }
        });

        if (error) alert(error.message);
    });
});

// Update simple account links based on the current session.
async function updateDivisionAccountLinks() {
    const user = await getDivisionUser();
    document.querySelectorAll("[data-account-link]").forEach(function (link) {
        link.textContent = user ? "My profile" : "Log in";
        link.href = user ? "profile.html" : "login.html";
    });
}

if (document.querySelector(".homepage-catig-games")) {
    loadDivisionGames();
}

updateDivisionAccountLinks();
