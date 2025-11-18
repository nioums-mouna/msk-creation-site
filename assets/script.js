// Menu mobile toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});
// partie faq
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    const line = item.querySelector(".faq-line");

    // applique la couleur personnalisée
    line.style.background = item.dataset.color;

    question.addEventListener("click", () => {
        item.classList.toggle("open");
    });
});
