function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("formMessage").innerText =
        "Thank you for contacting GB Health. Our team in South Sudan will reach out to you shortly.";
    this.reset();
});
