// JavaScript and jQuery functionality used across the website.
$(document).ready(function () {
  // Display the current year in the footer.
  $("#year").text(new Date().getFullYear());

  // Display today's date on the resume page, if that element exists.
  if ($("#today").length) {
    $("#today").text(new Date().toLocaleDateString());
  }

  // Print the resume or save it as a PDF using the browser print dialog.
  $("#printResume").on("click", function () {
    window.print();
  });

  // Basic client-side validation for the demo contact form.
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();

    const name = $("#visitorName").val().trim();
    const email = $("#visitorEmail").val().trim();
    const message = $("#message").val().trim();

    if (!name || !email || !message) {
      $("#formMessage").text("Please fill in all fields.");
      return;
    }

    $("#formMessage").text("Thank you, " + name + "! The form is valid.");
    this.reset();
  });
});
