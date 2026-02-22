// Example: Simple contact form alert
const form = document.getElementById("contactForm");
form.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("¡Gracias! Tu mensaje ha sido enviado.");
});