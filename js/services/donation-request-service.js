import emailjs, { EMAILJS_CONFIG } from "./emailjs-config.js";

function requiredText(value, label, maxLength = 500) {
  const clean = String(value ?? "").trim();
  if (!clean) throw new Error(`${label} is required.`);
  if (clean.length > maxLength) {
    throw new Error(`${label} is too long.`);
  }
  return clean;
}

export async function sendDonationRequest(donor, requester) {
  if (!donor) throw new Error("Please select a donor first.");

  const requesterName = requiredText(requester.name, "Your name", 100);
  const requesterEmail = requiredText(requester.email, "Your email", 254);
  const requesterPhone = requiredText(requester.phone, "Your mobile number", 11);
  const message = String(requester.message ?? "").trim().slice(0, 1500);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^01[0125][0-9]{8}$/;

  if (!emailPattern.test(requesterEmail)) {
    throw new Error("Please enter a valid email address.");
  }
  if (!phonePattern.test(requesterPhone)) {
    throw new Error("Please enter a valid Egyptian mobile number.");
  }

  const requestID = `HMR-${Date.now()}`;
  const templateParams = {
    donor_name: requiredText(donor.name, "Donor name", 120),
    donor_id: String(donor.id),
    blood_group: requiredText(donor.bloodGroup, "Blood group", 5),
    governorate: requiredText(donor.governorate, "Governorate", 80),
    district: requiredText(donor.district, "District", 80),

    requester_name: requesterName,
    requester_email: requesterEmail,
    requester_phone: requesterPhone,
    request_message: message || "No additional message.",

    request_id: requestID,
    request_date: new Date().toLocaleString("en-EG", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };

  await emailjs.send(
    EMAILJS_CONFIG.serviceID,
    EMAILJS_CONFIG.templateID,
    templateParams
  );

  return requestID;
}
