// Site-wide settings. Replace the portal URL when the results portal is deployed.
const SITE_CONFIG = {
  resultsPortalUrl: "https://YOUR-RESULTS-PORTAL-DOMAIN.example"
};

document.querySelectorAll("[data-portal-link]").forEach((link) => {
  link.href = SITE_CONFIG.resultsPortalUrl;
  if (SITE_CONFIG.resultsPortalUrl.includes("YOUR-RESULTS-PORTAL-DOMAIN")) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("The Results Portal link will be activated when the portal address is added in assets/js/site.js.");
    });
  }
});

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    document.body.classList.toggle("menu-open", !open);
  });
}
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

document.querySelectorAll(".contact-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const note = form.querySelector(".form-note");
    if (note) note.textContent = "Thank you. Connect this form to the school's official email or enquiry system before publishing.";
  });
});

/* NAVIGATION DROPDOWN FUNCTIONALITY */

document.querySelectorAll(".nav-dropdown-toggle").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();

    const dropdown = button.closest(".nav-dropdown");
    const isOpen = dropdown.classList.contains("open");

    // Close other dropdowns
    document.querySelectorAll(".nav-dropdown").forEach((item) => {
      item.classList.remove("open");
      item.querySelector(".nav-dropdown-toggle")
        .setAttribute("aria-expanded", "false");
    });

    // Toggle the selected dropdown
    if (!isOpen) {
      dropdown.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

// Close dropdowns when clicking outside
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-dropdown")) {
    document.querySelectorAll(".nav-dropdown").forEach((item) => {
      item.classList.remove("open");
      item.querySelector(".nav-dropdown-toggle")
        .setAttribute("aria-expanded", "false");
    });
  }
});

// Close dropdowns with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".nav-dropdown").forEach((item) => {
      item.classList.remove("open");
      item.querySelector(".nav-dropdown-toggle")
        .setAttribute("aria-expanded", "false");
    });
  }
});
