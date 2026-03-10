// ===== Smooth Scroll to Contact Section =====
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

// ===== Contact Form Submit =====
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Thank you! Your message has been received.");

    // Clear form after submit
    this.reset();
});