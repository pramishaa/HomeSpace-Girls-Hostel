
/* ===== Mobile Navigation ===== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

/* Close Mobile Menu After Clicking a Link */
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

/* Automatically Update the Copyright Year */
document.getElementById("year").textContent =
    new Date().getFullYear();

/* ===== Booking Form ===== */
const bookingForm = document.getElementById("bookingForm");
const formStatus = document.getElementById("formStatus");

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const room = document.getElementById("room").value;

    formStatus.className = "form-status";

    if (!name || !email || !room) {
        formStatus.textContent =
            "Please complete all required fields.";
        formStatus.classList.add("error");
        return;
    }

    formStatus.textContent =
        `Thank you, ${name}! Your ${room} inquiry has been prepared. ` +
        "Please contact the hostel to confirm availability.";

    formStatus.classList.add("success");

    // Clear the form after successful validation.
    bookingForm.reset();
});
