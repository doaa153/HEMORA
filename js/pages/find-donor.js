import "../main.js";
import { donors, districtsByGovernorate } from "../../data/donors.js";
import { sendDonationRequest } from "../services/donation-request-service.js";

const form = document.querySelector("#donor-search-form");
const bloodGroup = document.querySelector("#blood-group");
const governorate = document.querySelector("#governorate");
const district = document.querySelector("#district");
const results = document.querySelector("#donor-results");
const resultCount = document.querySelector("#result-count");
const clearButton = document.querySelector("#clear-filters");

function updateDistrictOptions() {
  const selectedGovernorate = governorate.value;
  const districts = selectedGovernorate
    ? districtsByGovernorate[selectedGovernorate] || []
    : Object.values(districtsByGovernorate).flat();

  district.innerHTML = '<option value="">All districts</option>';
  [...new Set(districts)].forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    district.append(option);
  });
}

function donorCard(donor) {
  return `
    <article class="donor-card">
      <div class="donor-card__top">
        <div class="donor-identity">
          <span class="donor-avatar" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="7" r="4"/>
              <path d="M4 21c.3-4.5 3.4-7 8-7s7.7 2.5 8 7"/>
            </svg>
          </span>
          <h3>${donor.name}</h3>
        </div>
        <span class="blood-badge">${donor.bloodGroup}</span>
      </div>

      <p class="donor-age">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4"/>
          <path d="M4 21c.5-4.5 3.5-7 8-7s7.5 2.5 8 7"/>
        </svg>
        ${donor.age} years old
      </p>

      <p class="donor-location">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/>
          <circle cx="12" cy="10" r="2.2"/>
        </svg>
        ${donor.governorate} – ${donor.district}
      </p>

      <span class="availability"><i></i>${donor.status}</span>

      <button type="button" class="contact-donor-button" data-donor-id="${donor.id}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
          aria-hidden="true">
          <rect x="6" y="2" width="12" height="20" rx="2.5"/>
          <path d="M11 18h2"/>
        </svg>
        Contact Donor
      </button>
    </article>
  `;
}

function renderResults(list) {
  resultCount.textContent = `(${list.length})`;
  if (!list.length) {
    results.innerHTML = `
      <div class="empty-state">
        <h3>No matching sample donors</h3>
        <p>Try changing the blood group or location filters.</p>
      </div>`;
    return;
  }
  results.innerHTML = list.map(donorCard).join("");
}

function searchDonors() {
  const filtered = donors.filter(
    (donor) =>
      (!bloodGroup.value || donor.bloodGroup === bloodGroup.value) &&
      (!governorate.value || donor.governorate === governorate.value) &&
      (!district.value || donor.district === district.value),
  );
  renderResults(filtered);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  searchDonors();
});

governorate.addEventListener("change", () => {
  updateDistrictOptions();
  searchDonors();
});

clearButton.addEventListener("click", () => {
  form.reset();
  updateDistrictOptions();
  searchDonors();
});

updateDistrictOptions();
searchDonors();

// CONTACT DONOR MODAL + EMAILJS
const contactModal = document.querySelector("#contact-modal");
const contactForm = document.querySelector("#contact-donor-form");
const contactFormWrapper = document.querySelector("#contact-form-wrapper");
const contactSuccess = document.querySelector("#contact-success");
const selectedDonorName = document.querySelector("#selected-donor-name");
const closeContactModal = document.querySelector("#close-contact-modal");
const successCloseButton = document.querySelector("#success-close-button");
const submitButton = contactForm.querySelector('button[type="submit"]');
const submitButtonText = submitButton.querySelector("span");
const requesterPhone = document.querySelector("#requester-phone");
const requestError = document.querySelector("#request-error");
const requestIDOutput = document.querySelector("#request-id-output");

let selectedDonor = null;
let isSending = false;

function setRequestError(message = "") {
  requestError.textContent = message;
  requestError.hidden = !message;
}

function openModal(donor) {
  selectedDonor = donor;
  selectedDonorName.textContent = donor.name;
  contactForm.reset();
  setRequestError("");
  contactFormWrapper.hidden = false;
  contactSuccess.hidden = true;
  contactModal.classList.add("is-open");
  contactModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.querySelector("#requester-name").focus();
}

results.addEventListener("click", (event) => {
  const contactButton = event.target.closest(".contact-donor-button");
  if (!contactButton) return;

  const donorId = Number(contactButton.dataset.donorId);
  const donor = donors.find((item) => item.id === donorId);
  if (donor) openModal(donor);
});

function closeModal() {
  if (isSending) return;
  contactModal.classList.remove("is-open");
  contactModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  contactForm.reset();
  setRequestError("");
  selectedDonor = null;
}

closeContactModal.addEventListener("click", closeModal);
successCloseButton.addEventListener("click", closeModal);

contactModal.addEventListener("click", (event) => {
  if (event.target.matches("[data-close-modal]")) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && contactModal.classList.contains("is-open")) {
    closeModal();
  }
});

requesterPhone.addEventListener("input", () => {
  requesterPhone.setCustomValidity("");
  setRequestError("");
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSending || !selectedDonor) return;

  setRequestError("");
  if (!contactForm.reportValidity()) return;

  // Honeypot: real users should leave this hidden field empty.
  if (contactForm.elements.companyWebsite.value.trim()) return;

  const phone = requesterPhone.value.trim();
  const egyptianPhoneRegex = /^01[0125][0-9]{8}$/;
  if (!egyptianPhoneRegex.test(phone)) {
    requesterPhone.setCustomValidity(
      "Please enter a valid Egyptian mobile number.",
    );
    requesterPhone.reportValidity();
    return;
  }
  requesterPhone.setCustomValidity("");

  const requester = {
    name: document.querySelector("#requester-name").value,
    email: document.querySelector("#requester-email").value,
    phone,
    message: document.querySelector("#contact-message").value,
  };

  isSending = true;
  submitButton.disabled = true;
  submitButtonText.textContent = "Sending...";

  try {
    const requestID = await sendDonationRequest(selectedDonor, requester);
    requestIDOutput.textContent = requestID;
    contactFormWrapper.hidden = true;
    contactSuccess.hidden = false;
  } catch (error) {
    console.error("HEMORA request failed:", error);
    setRequestError(
      "We couldn't send your request. Please check your connection and try again.",
    );
  } finally {
    isSending = false;
    submitButton.disabled = false;
    submitButtonText.textContent = "Send Request";
  }
});
