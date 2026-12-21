export function renderNavbar(basePath = "./") {
  const links = [
    ["Home", "index.html"],
    ["Find a Donor", "pages/find-donor.html"],
    ["Learning Hub", "pages/learning-hub.html"],
  ];

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  return `
    <header class="site-header">
      <nav class="navbar container" aria-label="Main navigation">

        <a
          class="brand"
          href="${basePath}index.html"
          translate="no"
        >
          <svg class="brand__icon" viewBox="0 0 40 48" aria-hidden="true">
            <path
              d="M20 2 C16 10 5 22 5 31 A15 15 0 0 0 35 31 C35 22 24 10 20 2Z"
              fill="currentColor"
            />
            <path
              d="M13 31 C13 36 16 39 21 40"
              fill="none"
              stroke="#ffffff"
              stroke-width="2.5"
              stroke-linecap="round"
            />
          </svg>

          <span class="brand__text">
            <span class="brand__name">HEMORA</span>
            <span class="brand__tagline">One Drop, One Life</span>
          </span>
        </a>

        <button
          class="nav-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded="false"
          data-nav-toggle
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div class="nav-links" data-nav-menu>
          ${links
            .map(([label, href]) => {
              const linkPage = href.split("/").pop();

              const isLearningModule =
                currentPage === "learning-module.html" &&
                linkPage === "learning-hub.html";

              const isActive = currentPage === linkPage || isLearningModule;

              return `
                <a
                  href="${basePath}${href}"
                  class="${isActive ? "is-active" : ""}"
                  ${isActive ? 'aria-current="page"' : ""}
                >
                  ${label}
                </a>
              `;
            })
            .join("")}
        </div>

      </nav>
    </header>
  `;
}
