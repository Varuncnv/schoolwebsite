function showMessage() {
  alert("Application form will open soon!");
}

// Contact Form Handling
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
});