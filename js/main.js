import { renderNavbar } from "../components/navbar.js";
import { renderFooter } from "../components/footer.js";

// Detect current page location
const isInPagesFolder = window.location.pathname.includes("/pages/");
const basePath = isInPagesFolder ? "../" : "./";

// Render shared components
const header = document.querySelector("#site-header");
const footer = document.querySelector("#site-footer");

if (header) {
  header.innerHTML = renderNavbar(basePath);

  // Set active navigation link automatically
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const navLinks = header.querySelectorAll("[data-nav-menu] a");

  navLinks.forEach((link) => {
    const linkUrl = new URL(link.href, window.location.origin);
    const linkPage = linkUrl.pathname.split("/").pop();

    const isLearningModule =
      currentPage === "learning-module.html" &&
      linkPage === "learning-hub.html";

    const isCurrentPage = linkPage === currentPage || isLearningModule;

    link.classList.toggle("is-active", isCurrentPage);

    if (isCurrentPage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if (footer) {
  footer.innerHTML = renderFooter(basePath);
}

// Mobile navigation
const toggle = document.querySelector("[data-nav-toggle]");
const menu = document.querySelector("[data-nav-menu]");

toggle?.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("is-open");

  toggle.setAttribute("aria-expanded", String(isOpen));
});

// Scroll reveal animation
const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          // Animate each element only once
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  // Fallback for browsers without IntersectionObserver
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}
