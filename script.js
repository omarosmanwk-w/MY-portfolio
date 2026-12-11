const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
let current = '';

sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
    }
});

navLinks.forEach(link => {
    link.classList.remove('active');

    if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
    }
});
});
const words = [
"SOC Analyst",
"SIEM & Log Analysis",
"Threat Detection",
"Incident Response",
"Security Monitoring"
];

const typingElements = document.querySelectorAll(".typing-text");

typingElements.forEach((typingText) => {

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    let currentWord = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 1500;
        isDeleting = true;
    }

    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
});
const journeyData = [
{
title: "Technical Foundations",
description: "Network Fundamentals, Linux Fundamentals, Python Programming, C Programming, C# Programming, JavaScript Programming, HTML, CSS",

icon: "bx-shield-quarter"
},
{
title: "Security Fundamentals",
description: " cryptography , CompTIA Security + (SY0-601) — Course Content Completed, Network Security — Huawei ICT Academy.",
icon: "bx-lock-alt",
certificate:"certificates/Network-Security.png"
},
{
title: "SOC & Response",
description: "Effective Threat Investigation for SOC Analysts — Book Study,  eCIR — Course Content Completed, SIEM tools,",
icon: "bx-radar"
},
{
title: "Digital Forensics",
description: "Windows Forensics, Memory Forensics.",
icon: "bx-search-alt"
}
];

const journeyTabs = document.querySelectorAll(".journey-tab");
const journeyContent = document.querySelector(".journey-content");

function changeJourney(tab) {
const step = Number(tab.dataset.step);
const data = journeyData[step];

if (!data) return;

journeyTabs.forEach(item => {
    item.classList.remove("active");
});

tab.classList.add("active");

journeyContent.innerHTML = `
    <div class="journey-icon">
        <i class="bx ${data.icon}"></i>
    </div>

    <div class="journey-info">
        <h3>${data.title}</h3>
        <p>${data.description}</p>
    
    

     ${data.certificate ? `

            <a href="${data.certificate}"

               target="_blank"

               class="certificate-link">

                View Certificate

            </a>

        ` : ""}

    </div>


`;
}

journeyTabs.forEach(tab => {

// Computer: Hover
tab.addEventListener("mouseenter", () => {
    changeJourney(tab);
});

// Mobile: Touch / Click
tab.addEventListener("click", () => {
    changeJourney(tab);
});
});

// ===== Mobile hamburger menu =====
const menuButton = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

function setMenu(open) {
    navbar.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuButton.querySelector("i").className = open ? "bx bx-x" : "bx bx-menu";
}

// Open or close when the icon is clicked
menuButton.addEventListener("click", () => {
    setMenu(!navbar.classList.contains("open"));
});

// Close after choosing a link
navLinks.forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});

// Close when tapping outside the header
document.addEventListener("click", event => {
    if (!event.target.closest(".header")) {
        setMenu(false);
    }
});

// Close with the Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navbar.classList.contains("open")) {
        setMenu(false);
        menuButton.focus();
    }
});

// Reset when the screen becomes wider than the mobile breakpoint
window.matchMedia("(max-width: 600px)").addEventListener("change", () => {
    setMenu(false);
});
