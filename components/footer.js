export function renderFooter(basePath = "./") {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">

        <div>
<a
  class="brand brand--footer"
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

          <p>
            An educational platform promoting awareness of blood donation
            and safe transfusion practices.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <a href="${basePath}pages/blood-donation.html">Blood Donation</a>
          <a href="${basePath}pages/find-donor.html">Find a Donor</a>
        </div>

        <div>
          <h3>Learn</h3>
          <a href="${basePath}pages/learning-hub.html">Learning Hub</a>
          <a href="${basePath}pages/quiz.html">Knowledge Quiz</a>
        </div>

      </div>

      <div class="container footer-bottom">
        <span>© 2026 One Drop, One Life. Educational project prototype.</span>
        <span>Fictional demo data · Not a real donor service</span>
      </div>
    </footer>
  `;
}
