// CURRENT LANGUAGE
let currentLanguage = "pt";

// LANGUAGE SWITCH
const languageBtn = document.getElementById("languageBtn");

languageBtn.addEventListener("click", () => {
    currentLanguage = currentLanguage === "pt" ? "en" : "pt";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-pt][data-en]").forEach(element => {
        element.textContent = element.dataset[currentLanguage];
    });

    languageBtn.textContent =
        currentLanguage === "pt" ? "🇬🇧 EN" : "🇵🇹 PT";
});


// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    menuBtn.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";
    });
});


// SCROLL ANIMATIONS
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});


// AUTOMATIC FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();