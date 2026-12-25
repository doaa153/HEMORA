// HEMORA EmailJS configuration
// This file is public because it runs in the browser.
// Never add your EmailJS Private Key here.

import emailjs from "https://cdn.jsdelivr.net/npm/@emailjs/browser@5/+esm";

export const EMAILJS_CONFIG = {
  serviceID: "service_54tvnjc",
  templateID: "template_sqvs37v",
  publicKey: "Aenhjzzr4fBysUE_V",
};

emailjs.init({
  publicKey: EMAILJS_CONFIG.publicKey,
  blockHeadless: true,
  limitRate: {
    id: "hemora-donation-request",
    throttle: 10000,
  },
});

export default emailjs;
