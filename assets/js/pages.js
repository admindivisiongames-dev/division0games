// Small interactions shared by the account and admin pages

// Show or hide password fields
const passwordButtons = document.querySelectorAll(".password-toggle");

passwordButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const passwordInput = button.parentElement.querySelector("input");

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            button.textContent = "Show";
        }
    });
});

// Switch between the sections in the admin page
const adminTabs = document.querySelectorAll(".page-tab");
const adminSections = document.querySelectorAll(".admin-section");

adminTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
        const sectionName = tab.dataset.section;

        adminTabs.forEach(function (item) {
            item.classList.remove("active");
        });

        adminSections.forEach(function (section) {
            section.hidden = true;
        });

        tab.classList.add("active");

        const selectedSection = document.querySelector("#" + sectionName);

        if (selectedSection) {
            selectedSection.hidden = false;
        }
    });
});
