// contact.js: preselects the plan, checks the forms, shows a thank-you message
const emailPattern = /^\S+@\S+\.\S+$/;

// Opened from an "Inquire" button? Preselect that plan (contact.html?plan=home-50)
const planFromLink = new URLSearchParams(window.location.search).get("plan");
const planSelect = document.querySelector("#inq-plan");
if (planFromLink && planSelect && planSelect.querySelector(`option[value="${planFromLink}"]`)) {
  planSelect.value = planFromLink;
}

function getError(field) {
  const value = field.value.trim();
  if (!value) return "This field is required.";
  if (field.type === "email" && !emailPattern.test(value)) return "Enter a valid email address.";
  if (field.name === "contact" && !emailPattern.test(value) && value.replace(/\D/g, "").length < 7) {
    return "Enter a valid phone number or email.";
  }
  return "";
}

document.querySelectorAll("form[data-form]").forEach((form) => {
  const status = form.querySelector(".form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let allValid = true;

    form.querySelectorAll("input, select, textarea").forEach((field) => {
      const message = getError(field);
      field.parentElement.querySelector(".error").textContent = message;
      field.classList.toggle("invalid", Boolean(message));
      if (message) allValid = false;
    });

    if (!allValid) {
      status.textContent = "Please fix the highlighted fields.";
      status.className = "form-status bad";
      return;
    }

    // No backend yet: the form is checked here but not sent anywhere
    status.textContent = form.dataset.success;
    status.className = "form-status good";
    form.reset();
  });
});
