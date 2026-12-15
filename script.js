// Display the current year in the footer.
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// Display today's date on the resume page, if that element exists.
const today = document.getElementById("today");
if (today) {
  today.textContent = new Date().toLocaleDateString();
}

// Print the resume or save it as a PDF using the browser print dialog.
const printResume = document.getElementById("printResume");
if (printResume) {
  printResume.addEventListener("click", function () {
    window.print();
  });
}

// Basic client-side validation for the demo contact form.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (!name || !email || !message) {
      formMessage.textContent = "Please fill in all fields.";
      return;
    }

    formMessage.textContent = "Thank you, " + name + "! The form is valid.";
    contactForm.reset();
  });
}
