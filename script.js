// Basic form handling and small UX improvements
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Simple validation
      const name = form.elements["name"].value.trim();
      const email = form.elements["email"].value.trim();

      if (!name || !email) {
        alert("Please provide your name and email.");
        return;
      }

      // Here you could send the data to a server using fetch()
      // For now we just show a confirmation and reset the form
      alert("Thank you! Your message has been sent.");
      form.reset();
    });
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
