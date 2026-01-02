// DARK MODE TOGGLE
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// HAMBURGER MENU
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// ACTIVE LINK ON SCROLL
const sections = document.querySelectorAll("section, header");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
};

// TYPING EFFECT
const text = "Building software by describing ideas, not typing every line.";
let index = 0;
const typingElement = document.getElementById("typing");

function typeEffect() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}

typeEffect();

function showIdea() {
    const input = document.getElementById("prompt").value;
    const output = document.getElementById("output");

    if (!input) {
        output.textContent = "Please describe an idea.";
        return;
    }

    output.textContent = `Great idea! Using vibe coding, you could break "${input}" into steps and let AI generate the code for each part.`;
}


window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
