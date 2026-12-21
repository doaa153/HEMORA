// HEMORA Learning Hub - all educational topic content lives here.
// Keep page navigation, progress and module selection in learning-module.js.

export function renderDonationOverview() {
  return `
      <section class="lesson-section">
        <div class="lesson-section-heading">
          <span class="lesson-section-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v18M3 12h18"
                    fill="none" stroke="currentColor"
                    stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </span>

          <div>
            <span class="lesson-kicker">01 / INTRODUCTION</span>
            <h3>Understanding Blood</h3>
          </div>
        </div>

        <p class="lesson-paragraph">
          Blood is a vital connective tissue that circulates throughout
          the cardiovascular system. It transports oxygen, protects
          against infections, and helps maintain the body's internal balance.
        </p>

        <div class="blood-components-grid">
          <article class="blood-component-card">
            <div class="component-illustration component-rbc">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <ellipse cx="24" cy="24" rx="18" ry="13"
                         fill="none" stroke="currentColor" stroke-width="3"/>
                <ellipse cx="24" cy="24" rx="9" ry="5"
                         fill="none" stroke="currentColor" stroke-width="2.5"/>
              </svg>
            </div>
            <h4>Red Blood Cells</h4>
            <p>Transport oxygen from the lungs to body tissues.</p>
          </article>

          <article class="blood-component-card">
            <div class="component-illustration component-wbc">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="17"
                        fill="none" stroke="currentColor" stroke-width="2.5"/>
                <path d="M18 18c-5 2-4 10 1 11 4 2 5-3 9-3s6-5 2-8c-4-3-7 2-12 0Z"
                      fill="none" stroke="currentColor"
                      stroke-width="2.5" stroke-linejoin="round"/>
              </svg>
            </div>
            <h4>White Blood Cells</h4>
            <p>Help protect the body against infections.</p>
          </article>

          <article class="blood-component-card">
            <div class="component-illustration component-platelets">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="15" cy="16" r="5" fill="currentColor"/>
                <circle cx="30" cy="13" r="4" fill="currentColor"/>
                <circle cx="25" cy="29" r="6" fill="currentColor"/>
                <circle cx="12" cy="34" r="3.5" fill="currentColor"/>
                <circle cx="37" cy="34" r="4" fill="currentColor"/>
              </svg>
            </div>
            <h4>Platelets</h4>
            <p>Help blood clot and prevent excessive bleeding.</p>
          </article>

          <article class="blood-component-card">
            <div class="component-illustration component-plasma">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="M24 5S10 22 10 30a14 14 0 0 0 28 0C38 22 24 5 24 5Z"
                      fill="none" stroke="currentColor" stroke-width="2.5"/>
                <path d="M17 31c1 4 4 6 8 6"
                      fill="none" stroke="currentColor"
                      stroke-width="2.5" stroke-linecap="round"/>
              </svg>
            </div>
            <h4>Plasma</h4>
            <p>Transports nutrients, hormones, proteins, and waste products.</p>
          </article>
        </div>
      </section>

      <section class="lesson-section">
        <div class="lesson-section-heading">
          <span class="lesson-section-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z"
                    fill="none" stroke="currentColor" stroke-width="1.8"/>
            </svg>
          </span>

          <div>
            <span class="lesson-kicker">02 / DEFINITION</span>
            <h3>What Is Blood Donation?</h3>
          </div>
        </div>

        <div class="definition-panel">
          <p>
            Blood donation is a medical procedure in which an eligible
            individual voluntarily gives blood or specific blood components
            for therapeutic use in patients who need transfusion.
          </p>

          <div class="definition-highlight">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v18M3 12h18"
                    fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round"/>
            </svg>
            <span>
              Donated blood may be used as whole blood in selected situations
              or separated into components for different patients.
            </span>
          </div>
        </div>
      </section>

      <section class="lesson-section">
        <div class="lesson-section-heading">
          <span class="lesson-section-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z"
                    fill="none" stroke="currentColor" stroke-width="1.8"/>
            </svg>
          </span>

          <div>
            <span class="lesson-kicker">03 / DONATION METHODS</span>
            <h3>Types of Blood Donation</h3>
          </div>
        </div>

        <p class="lesson-paragraph">
          The two main collection methods are Whole Blood Donation and Apheresis.
        </p>

        <div class="donation-methods-grid">
          <article class="donation-method-card">
            <div class="method-card-top">
              <span class="method-number">01</span>

              <div class="method-icon method-icon-bag">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M16 7h16M18 7v7m12-7v7"
                        fill="none" stroke="currentColor"
                        stroke-width="2.5" stroke-linecap="round"/>
                  <path d="M14 14h20l3 25H11l3-25Z"
                        fill="none" stroke="currentColor"
                        stroke-width="2.5" stroke-linejoin="round"/>
                  <path d="M14 28h20" stroke="currentColor" stroke-width="2"/>
                  <path d="M20 33h8" stroke="currentColor"
                        stroke-width="2.5" stroke-linecap="round"/>
                </svg>
              </div>
            </div>

            <h4>Whole Blood Donation</h4>
            <p>
              Blood is collected directly from a vein into a sterile
              collection bag containing an anticoagulant-preservative solution.
            </p>

            <div class="method-detail">
              <strong>What is collected?</strong>
              <span>Whole blood containing red cells, white cells, platelets, and plasma.</span>
            </div>

            <div class="method-detail">
              <strong>What happens next?</strong>
              <span>It may be separated into individual blood components.</span>
            </div>
          </article>

          <article class="donation-method-card">
            <div class="method-card-top">
              <span class="method-number">02</span>

              <div class="method-icon method-icon-machine">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <rect x="9" y="7" width="30" height="34" rx="5"
                        fill="none" stroke="currentColor" stroke-width="2.5"/>
                  <circle cx="24" cy="21" r="8"
                          fill="none" stroke="currentColor" stroke-width="2.5"/>
                  <path d="M24 13v8l5 3M17 34h14"
                        fill="none" stroke="currentColor"
                        stroke-width="2.5" stroke-linecap="round"/>
                </svg>
              </div>
            </div>

            <h4>Apheresis Donation</h4>
            <p>
              Blood passes through an automated machine that separates
              and collects a specific component.
            </p>

            <div class="method-detail">
              <strong>What is collected?</strong>
              <span>A selected component, such as platelets or plasma.</span>
            </div>

            <div class="method-detail">
              <strong>What happens next?</strong>
              <span>The remaining blood components are returned to the donor.</span>
            </div>
          </article>
        </div>
      </section>

      <section class="lesson-section">
        <div class="lesson-section-heading">
          <span class="lesson-section-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9"
                      fill="none" stroke="currentColor" stroke-width="1.8"/>
              <path d="M12 7v10M7 12h10"
                    stroke="currentColor" stroke-width="1.8"
                    stroke-linecap="round"/>
            </svg>
          </span>

          <div>
            <span class="lesson-kicker">04 / APHERESIS</span>
            <h3>Main Types of Apheresis</h3>
          </div>
        </div>

        <div class="apheresis-types-list">
          <article class="apheresis-type-item">
            <span class="apheresis-type-index">01</span>
            <div>
              <h4>Plateletpheresis</h4>
              <p>Collects platelets for selected patients who need platelet support.</p>
            </div>
            <span class="apheresis-type-tag">Platelets</span>
          </article>

          <article class="apheresis-type-item">
            <span class="apheresis-type-index">02</span>
            <div>
              <h4>Plasmapheresis</h4>
              <p>Collects plasma containing important proteins and clotting factors.</p>
            </div>
            <span class="apheresis-type-tag">Plasma</span>
          </article>

          <article class="apheresis-type-item">
            <span class="apheresis-type-index">03</span>
            <div>
              <h4>Leukapheresis</h4>
              <p>Collects selected white blood cells for specific medical uses.</p>
            </div>
            <span class="apheresis-type-tag">White cells</span>
          </article>
        </div>
      </section>

      <section class="lesson-takeaway">
        <div class="takeaway-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a9 9 0 1 0 9 9"
                  fill="none" stroke="currentColor"
                  stroke-width="1.8" stroke-linecap="round"/>
            <path d="M12 7v5l3 2"
                  fill="none" stroke="currentColor"
                  stroke-width="1.8" stroke-linecap="round"/>
            <path d="M17 3h4v4"
                  fill="none" stroke="currentColor"
                  stroke-width="1.8" stroke-linecap="round"
                  stroke-linejoin="round"/>
          </svg>
        </div>

        <div>
          <span class="lesson-kicker">KEY TAKEAWAY</span>
          <h3>One Goal, Different Collection Methods</h3>
          <p>
            Whole blood donation collects blood as a complete unit,
            while apheresis collects a selected component and returns
            the remaining components to the donor.
          </p>
        </div>
      </section>

      <p class="lesson-disclaimer">
        Educational content only. Donation procedures and eligibility
        requirements must follow applicable blood service guidelines
        and professional medical assessment.
      </p>
    `;
}

// =====================================
// TOPIC 02 - DONOR ELIGIBILITY
// =====================================

export function renderDonorEligibility() {
  return `
      <section class="lesson-section">
        <div class="lesson-section-heading">
          <span class="lesson-section-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3 4 6v5c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-3Z"
                    fill="none" stroke="currentColor" stroke-width="1.8"/>
              <path d="m8.5 12 2.3 2.3 4.7-5"
                    fill="none" stroke="currentColor" stroke-width="1.8"/>
            </svg>
          </span>

          <div>
            <span class="lesson-kicker">01 / ELIGIBILITY</span>
            <h3>Who Can Donate Blood?</h3>
          </div>
        </div>

        <p class="lesson-paragraph">
          Donors must meet health and safety requirements to protect
          both themselves and blood recipients.
        </p>

        <div class="eligibility-grid">
          <article class="eligibility-card">
            <span>01</span>
            <h4>Age</h4>
            <p>Must fall within the age range accepted by the local blood service.</p>
          </article>

          <article class="eligibility-card">
            <span>02</span>
            <h4>Weight</h4>
            <p>Must meet the minimum weight requirement for safe donation.</p>
          </article>

          <article class="eligibility-card">
            <span>03</span>
            <h4>General Health</h4>
            <p>Should be feeling well and free from conditions that make donation unsafe.</p>
          </article>

          <article class="eligibility-card">
            <span>04</span>
            <h4>Hemoglobin</h4>
            <p>Must have an acceptable hemoglobin level based on screening.</p>
          </article>

          <article class="eligibility-card">
            <span>05</span>
            <h4>Donation History</h4>
            <p>Must follow the required interval since the previous donation.</p>
          </article>

          <article class="eligibility-card">
            <span>06</span>
            <h4>Screening</h4>
            <p>Must complete the health questionnaire and donor assessment.</p>
          </article>
        </div>

        <div class="lesson-note">
          <strong>Remember</strong>
          <p>
            Final eligibility is determined by qualified blood bank staff
            according to local guidelines and screening results.
          </p>
        </div>
      </section>
    `;
}

// =====================================
// TOPIC 03 - DEFERRAL CONDITIONS
// =====================================

export function renderDeferralConditions() {
  return `
      <section class="lesson-section">
        <div class="lesson-section-heading">
          <span class="lesson-section-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9"
                      fill="none" stroke="currentColor" stroke-width="1.8"/>
              <path d="M12 7v5l3 2"
                    fill="none" stroke="currentColor"
                    stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </span>

          <div>
            <span class="lesson-kicker">02 / DONOR SAFETY</span>
            <h3>When Should Donation Be Deferred?</h3>
          </div>
        </div>

        <p class="lesson-paragraph">
          Deferral means postponing or excluding a person from donating
          to maintain donor and recipient safety.
        </p>

        <div class="deferral-card temporary">
          <div class="deferral-heading">
            <span class="deferral-symbol">↻</span>
            <div>
              <h4>Temporary Deferral</h4>
              <p>Donation may be allowed after a specified period.</p>
            </div>
          </div>

          <ul>
            <li>Fever or an acute infection.</li>
            <li>Some medications or recent medical treatments.</li>
            <li>Recent surgery or certain medical procedures.</li>
            <li>Pregnancy and certain postpartum periods.</li>
            <li>Recent tattooing or piercing, according to local rules.</li>
          </ul>
        </div>

        <div class="deferral-card permanent">
          <div class="deferral-heading">
            <span class="deferral-symbol">!</span>
            <div>
              <h4>Permanent or Long-Term Deferral</h4>
              <p>Some conditions may prevent donation indefinitely.</p>
            </div>
          </div>

          <ul>
            <li>Certain serious infectious diseases.</li>
            <li>Some significant chronic medical conditions.</li>
            <li>Other conditions identified by approved donor-selection criteria.</li>
          </ul>
        </div>

        <div class="lesson-note">
          <strong>Important</strong>
          <p>
            Deferral periods and exclusion criteria vary by country and
            blood service. Donors should disclose their medical history honestly.
          </p>
        </div>
      </section>
    `;
}

// =====================================
// TOPIC 04 - DONATION PROCEDURE
// =====================================

export function renderDonationProcedure() {
  return `
      <section class="lesson-section">
        <div class="lesson-section-heading">
          <span class="lesson-section-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"
                    fill="none" stroke="currentColor"
                    stroke-width="1.8" stroke-linecap="round"
                    stroke-linejoin="round"/>
            </svg>
          </span>

          <div>
            <span class="lesson-kicker">03 / THE PROCESS</span>
            <h3>How Does Blood Donation Work?</h3>
          </div>
        </div>

        <p class="lesson-paragraph">
          Blood donation follows a series of steps designed to make
          the process safe and comfortable.
        </p>

        <div class="procedure-timeline">
          <article class="procedure-step">
            <span class="procedure-number">01</span>
            <div>
              <h4>Registration</h4>
              <p>Donor identity and basic information are recorded.</p>
            </div>
          </article>

          <article class="procedure-step">
            <span class="procedure-number">02</span>
            <div>
              <h4>Health Screening</h4>
              <p>A health questionnaire and required checks are completed.</p>
            </div>
          </article>

          <article class="procedure-step">
            <span class="procedure-number">03</span>
            <div>
              <h4>Blood Collection</h4>
              <p>Blood is collected using sterile, single-use equipment.</p>
            </div>
          </article>

          <article class="procedure-step">
            <span class="procedure-number">04</span>
            <div>
              <h4>Rest & Refreshments</h4>
              <p>The donor rests and receives refreshments after donation.</p>
            </div>
          </article>

          <article class="procedure-step">
            <span class="procedure-number">05</span>
            <div>
              <h4>Post-Donation Care</h4>
              <p>The donor receives aftercare instructions before leaving.</p>
            </div>
          </article>
        </div>

        <div class="lesson-note">
          <strong>After Donation</strong>
          <p>
            Follow staff instructions, drink fluids, and avoid strenuous
            activity for the recommended period.
          </p>
        </div>
      </section>
    `;
}

// =====================================
// TOPIC 05 - KNOWLEDGE CHECK
// =====================================

export function renderDonationQuiz() {
  return `
    <section class="lesson-section">
      <div class="lesson-section-heading">
        <span class="lesson-section-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 9a3 3 0 1 1 5.5 1.7c-1.2 1.1-2.5 1.5-2.5 3.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="18" r="1" fill="currentColor"/></svg>
        </span>
        <div><span class="lesson-kicker">05 / TEST YOUR KNOWLEDGE</span><h3>Blood Donation Knowledge Check</h3></div>
      </div>
      <p class="lesson-paragraph">Choose one answer for each question to review the key concepts from this module.</p>
      ${renderQuizQuestion(1, "Which blood component helps the body form clots?", ["Red blood cells", "Platelets", "Plasma"], 1)}
      ${renderQuizQuestion(2, "What is collected during whole blood donation?", ["All blood components together", "Only platelets", "Only plasma"], 0)}
      ${renderQuizQuestion(3, "What happens during apheresis?", ["All blood is discarded", "A selected component is collected and the remaining components are returned", "No blood is collected"], 1)}
      ${renderQuizQuestion(4, "Which step is normally performed before blood collection?", ["Health screening", "Post-donation rest", "Component storage"], 0)}
      ${renderQuizQuestion(5, "Who makes the final decision about donor eligibility?", ["The donor alone", "A website quiz", "Qualified blood bank staff"], 2)}
      <div class="quiz-result" data-quiz-result aria-live="polite"><strong>0 / 5 correct</strong><span>Answer the questions to see your result.</span></div>
    </section>`;
}

function renderQuizQuestion(number, question, options, correctIndex) {
  return `<div class="quiz-question" data-quiz-question data-correct-index="${correctIndex}">
    <h4>${number}. ${question}</h4><div class="quiz-options">
      ${options.map((option, index) => `<button type="button" data-answer-index="${index}">${option}</button>`).join("")}
    </div><p class="quiz-feedback" aria-live="polite"></p></div>`;
}

export function initializeDonationQuiz(container) {
  initializeQuiz(container, "[data-quiz-question]", "[data-quiz-result]");
}

function initializeQuiz(container, questionSelector, resultSelector) {
  const questions = container.querySelectorAll(questionSelector);
  const result = container.querySelector(resultSelector);
  if (!questions.length || !result) return;
  const updateResult = () => {
    let answered = 0,
      correct = 0;
    questions.forEach((question) => {
      const selected = question.querySelector("button.is-selected");
      if (selected) {
        answered++;
        if (selected.dataset.isCorrect === "true") correct++;
      }
    });
    result.querySelector("strong").textContent =
      `${correct} / ${questions.length} correct`;
    result.querySelector("span").textContent =
      answered === questions.length
        ? correct === questions.length
          ? "Excellent! You got all answers correct."
          : "Quiz completed. Review the explanations and try again later."
        : `${questions.length - answered} question(s) remaining.`;
  };
  questions.forEach((question) => {
    const buttons = [...question.querySelectorAll("button")];
    const feedback = question.querySelector(".quiz-feedback");
    buttons.forEach((button) =>
      button.addEventListener("click", () => {
        if (question.dataset.answered === "true") return;
        question.dataset.answered = "true";
        const selectedIndex = Number(button.dataset.answerIndex);
        const correctIndex = Number(question.dataset.correctIndex);
        const isCorrect = selectedIndex === correctIndex;
        button.dataset.isCorrect = String(isCorrect);
        button.classList.add(
          "is-selected",
          isCorrect ? "is-correct" : "is-wrong",
        );
        if (!isCorrect) buttons[correctIndex]?.classList.add("show-correct");
        feedback.textContent = isCorrect
          ? "Correct! Well done."
          : "Not quite. The correct answer is highlighted.";
        feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;
        buttons.forEach((item) => (item.disabled = true));
        updateResult();
      }),
    );
  });
}

// =====================================
// MODULE 02 - BLOOD TRANSFUSION CONTENT
// =====================================

export function renderBloodComponents() {
  return `
 <section class="lesson-section">
  <div class="lesson-section-heading"><span class="lesson-section-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span><div><span class="lesson-kicker">01 / COMPONENTS</span><h3>Understanding Blood Components</h3></div></div>
  <p class="lesson-paragraph">Blood is made up of a liquid portion and cellular components. Donated blood can be processed into components so patients receive what they need.</p>
  <div class="components-overview"><div class="component-visual" role="img" aria-label="Illustration of blood separated into plasma, buffy coat and red blood cells"><div class="component-layer component-plasma-layer">Plasma <span>~55%</span></div><div class="component-layer component-buffy-layer">Buffy coat <span>less than 1%</span></div><div class="component-layer component-rbc-layer">Red blood cells <span>~45%</span></div></div></div>
  <div class="blood-component-details">
   <article class="blood-detail-card detail-rbc"><h4>Red Blood Cells (RBCs)</h4><p>Carry oxygen from the lungs to body tissues. Red cell transfusions may be used for significant blood loss or selected cases of anemia.</p></article>
   <article class="blood-detail-card detail-platelets"><h4>Platelets</h4><p>Help form platelet plugs and support blood clotting. Platelet transfusions may be considered for selected patients with a low platelet count or platelet dysfunction.</p></article>
   <article class="blood-detail-card detail-plasma"><h4>Plasma</h4><p>The liquid part of blood. It contains water, proteins and clotting factors, and may be used in selected cases of clotting-factor deficiency.</p></article>
   <article class="blood-detail-card detail-wbc"><h4>White Blood Cells (WBCs)</h4><p>Support immune defense against infection. Granulocyte transfusions are uncommon and reserved for carefully selected clinical situations.</p></article>
  </div>
  <div class="component-comparison"><h4>Quick Comparison</h4><div class="comparison-row"><strong>Red cells</strong><span>Oxygen transport</span></div><div class="comparison-row"><strong>Platelets</strong><span>Clot formation</span></div><div class="comparison-row"><strong>Plasma</strong><span>Clotting factors and transport proteins</span></div><div class="comparison-row"><strong>White cells</strong><span>Immune defense</span></div></div>
  <p class="lesson-disclaimer">Component selection and transfusion decisions are made by qualified healthcare professionals according to patient assessment and local protocols.</p>
 </section>`;
}

export function renderTransfusionProcedure() {
  return `<section class="lesson-section"><div class="lesson-section-heading"><span class="lesson-kicker">02 / THE PROCESS</span><h3>Blood Transfusion Procedure</h3></div><p class="lesson-paragraph">A safe transfusion follows identification, compatibility and monitoring steps according to the healthcare facility protocol.</p><div class="transfusion-checklist">
 ${[
   [
     "01",
     "Prescription and preparation",
     "Confirm the order, indication, consent requirements and relevant patient information.",
   ],
   [
     "02",
     "Patient identification",
     "Use the approved identifiers and match the patient with the documentation and blood component.",
   ],
   [
     "03",
     "Compatibility and product checks",
     "Verify compatibility testing, component label, expiry, integrity and any special requirements.",
   ],
   [
     "04",
     "Baseline assessment",
     "Assess and document baseline observations, then explain the procedure to the patient.",
   ],
   [
     "05",
     "Administration and monitoring",
     "Use the approved equipment and monitor the patient closely, especially at the start of transfusion.",
   ],
   [
     "06",
     "Completion and documentation",
     "Record the component details, start and finish times, observations and patient response.",
   ],
 ]
   .map(
     ([n, t, d]) =>
       `<article class="transfusion-check-item"><span class="check-number">${n}</span><div><h4>${t}</h4><p>${d}</p></div></article>`,
   )
   .join("")}
 </div><div class="lesson-note"><strong>Safety first</strong><p>Always follow the institution's transfusion policy. If a reaction is suspected, stop the transfusion and follow the emergency protocol immediately.</p></div></section>`;
}

export function renderNursingResponsibilities() {
  const phases = [
    [
      "Before transfusion",
      "Preparation and verification",
      [
        "Verify the prescription and patient identity using the required identifiers.",
        "Check consent and explain the procedure to the patient.",
        "Review relevant history, allergies and baseline observations.",
        "Verify the blood component and compatibility details with the required checker.",
        "Ensure appropriate access and equipment are available.",
      ],
    ],
    [
      "During transfusion",
      "Observation and response",
      [
        "Start and monitor the transfusion according to local policy.",
        "Observe the patient closely, particularly during the initial period.",
        "Monitor and document vital signs at the required intervals.",
        "Watch for fever, chills, rash, breathing difficulty, pain or other new symptoms.",
        "Respond promptly and follow the reaction protocol if concerns arise.",
      ],
    ],
    [
      "After transfusion",
      "Evaluation and documentation",
      [
        "Record completion time, component details and patient observations.",
        "Assess and document the patient response.",
        "Dispose of equipment and residual product according to policy.",
        "Report and document any suspected reaction or incident.",
        "Provide follow-up instructions as appropriate.",
      ],
    ],
  ];
  return `<section class="lesson-section"><div class="lesson-section-heading"><span class="lesson-kicker">03 / NURSING CARE</span><h3>Nursing Responsibilities</h3></div><p class="lesson-paragraph">Nursing care supports patient safety throughout the transfusion process.</p><div class="nursing-phases">${phases.map(([title, sub, items], i) => `<article class="nursing-phase"><div class="nursing-phase-header"><span class="nursing-phase-icon">0${i + 1}</span><div><h4>${title}</h4><p>${sub}</p></div></div><ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul></article>`).join("")}</div><p class="lesson-disclaimer">These are educational responsibilities. Follow the scope of practice and current facility policy.</p></section>`;
}

export function renderTransfusionComplications() {
  const acute = [
    [
      "Febrile non-haemolytic reaction",
      "Fever, chills or rigors during or shortly after transfusion.",
    ],
    [
      "Allergic reaction",
      "Itching, hives or rash; severe reactions may involve breathing or circulation.",
    ],
    [
      "Acute haemolytic reaction",
      "May involve fever, chills, back or chest pain, hypotension or dark urine.",
    ],
    [
      "TACO",
      "Fluid overload may cause breathlessness, hypertension and pulmonary oedema.",
    ],
    [
      "TRALI",
      "Acute respiratory distress and hypoxia during or within hours of transfusion.",
    ],
    [
      "Bacterial contamination / sepsis",
      "Fever, rigors, hypotension or signs of systemic infection.",
    ],
  ];
  const delayed = [
    [
      "Delayed haemolytic reaction",
      "May present days later with falling haemoglobin, jaundice or fever.",
    ],
    [
      "Alloimmunization",
      "Development of antibodies against red cell or other blood cell antigens.",
    ],
    [
      "Iron overload",
      "Can occur after repeated red cell transfusions over time.",
    ],
    [
      "Post-transfusion purpura",
      "Rare immune complication associated with a marked platelet decrease.",
    ],
  ];
  const cards = (arr) =>
    arr
      .map(
        ([t, d]) =>
          `<article class="complication-type-card"><h4>${t}</h4><p>${d}</p></article>`,
      )
      .join("");
  return `<section class="lesson-section"><div class="lesson-section-heading"><span class="lesson-kicker">04 / PATIENT SAFETY</span><h3>Transfusion Complications</h3></div><p class="lesson-paragraph">Transfusion reactions may occur during transfusion or later. Early recognition and prompt action are essential.</p><div class="complication-types"><div class="complication-type-tag acute">
  <span class="complication-tag-icon">01</span>
  <span>
    <strong>Acute Complications</strong>
    <small>During transfusion or within 24 hours</small>
  </span>
</div>${cards(acute)}</div><div class="complication-types"><div class="complication-type-tag delayed">
  <span class="complication-tag-icon">02</span>
  <span>
    <strong>Delayed Complications</strong>
    <small>After 24 hours</small>
  </span>
</div>${cards(delayed)}</div><div class="reaction-response"><h4>What should the nurse do if a reaction is suspected?</h4><ol class="reaction-steps"><li>Stop the transfusion immediately.</li><li>Maintain appropriate venous access according to local protocol; do not flush the blood product through.</li><li>Assess the patient and obtain vital signs; call for urgent clinical assistance.</li><li>Recheck patient and product identification and notify the responsible clinician and transfusion service.</li><li>Follow the facility procedure for returning the product and sending required samples.</li><li>Document the event, observations and actions taken.</li></ol></div><div class="lesson-note"><strong>Prevention</strong><p>Accurate patient identification, compatibility checks, correct product handling and close monitoring help reduce risk.</p></div><p class="lesson-disclaimer">This summary is educational and does not replace local transfusion reaction protocols or clinical judgment.</p></section>`;
}

export function renderTransfusionVideoQuiz() {
  return `
    <section class="lesson-section">

      <div class="lesson-section-heading">
        <span class="lesson-kicker">05 / VIDEO & KNOWLEDGE CHECK</span>
        <h3>Educational Video</h3>
      </div>

      <div class="youtube-video">
        <iframe
          src="https://www.youtube.com/embed/SX_bbPvbKMM"
          title="Blood Transfusion Educational Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen>
        </iframe>
      </div>

      <div class="lesson-section-heading">
        <span class="lesson-kicker">TEST YOUR KNOWLEDGE</span>
        <h3>Blood Transfusion Quiz</h3>
      </div>

      <p class="lesson-paragraph">
        Choose the best answer for each question.
      </p>

      ${renderQuizQuestion(1, "Which component primarily carries oxygen?", ["Platelets", "Red blood cells", "Plasma"], 1)}

      ${renderQuizQuestion(2, "What is the main role of platelets?", ["Oxygen transport", "Immune defense", "Supporting blood clotting"], 2)}

      ${renderQuizQuestion(3, "What should be done first if a transfusion reaction is suspected?", ["Increase the transfusion rate", "Stop the transfusion", "Wait for the next routine observation"], 1)}

      ${renderQuizQuestion(4, "When should the patient be closely observed?", ["Especially at the start of transfusion", "Only after the transfusion ends", "Monitoring is not required"], 0)}

      ${renderQuizQuestion(5, "Which is an example of a delayed complication?", ["Alloimmunization", "Immediate itching only", "A reaction before the transfusion starts"], 0)}

      <div class="quiz-result" data-transfusion-quiz-result aria-live="polite">
        <strong>0 / 5 correct</strong>
        <span>Answer the questions to see your result.</span>
      </div>

    </section>
  `;
}

export function initializeTransfusionQuiz(container) {
  initializeQuiz(
    container,
    "[data-quiz-question]",
    "[data-transfusion-quiz-result]",
  );
}

// Topic ID -> content renderer. IDs must match learning-module.js.
export const donationContent = {
  "donation-overview": renderDonationOverview,
  "donor-eligibility": renderDonorEligibility,
  "donation-deferral": renderDeferralConditions,
  "donation-procedure": renderDonationProcedure,
  "donation-quiz": renderDonationQuiz,
};

export const transfusionContent = {
  "blood-components": renderBloodComponents,
  "transfusion-procedure": renderTransfusionProcedure,
  "nursing-responsibilities": renderNursingResponsibilities,
  "transfusion-complications": renderTransfusionComplications,
  "transfusion-video-quiz": renderTransfusionVideoQuiz,
};
