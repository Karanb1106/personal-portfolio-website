const toggle = document.getElementById("menu-toggle");

if (toggle) {
  toggle.addEventListener("change", () => {
    document.body.classList.toggle("no-scroll", toggle.checked);
  });
}

const words = [
  "Full Stack Developer",
  "Frontend Developer",
  "Software Developer",
  "DSA Enthusiast",
  "MERN Stack Developer",
];

const typingText = document.getElementById("typing-span");

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingDelay = 100;
const erasingDelay = 80;
const nextWordDelay = 1200;

function typeEffect() {
  if (!typingText) return;

  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typingText.textContent = currentWord.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, nextWordDelay);
      return;
    }
  } else {
    typingText.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? erasingDelay : typingDelay);
}

document.addEventListener("DOMContentLoaded", () => {
  if (words.length && typingText) {
    setTimeout(typeEffect, nextWordDelay);
  }
});

const navlinks = document.querySelectorAll(".navlink");
const tabs = document.querySelectorAll(".content");

navlinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // Active nav link
    navlinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    // Active tab
    const tabName = link.dataset.tab;
    tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.id === tabName);
    });

    // Load services dynamically
    if (tabName === "services") loadServices();

    toggle.checked = false;
  });
});

function loadServices() {
  const serviceList = [
    {
      id: 1,
      icon: "ph-code",
      text: "Web Development",
      para: "Building responsive, high-performance, and scalable websites using modern web technologies.",
    },
    {
      id: 2,
      icon: "ph-code",
      text: "Full Stack Development",
      para: "Building scalable full-stack applications, from database design to frontend deployment.",
    },
    {
      id: 3,
      icon: "ph-puzzle-piece",
      text: "Problem Solving & DSA",
      para: "Applying data structures and algorithms to write optimized and maintainable solutions.",
    },
  ];

  const servicesContainer = document.querySelector(".service-list");
  if (!servicesContainer) return;

  servicesContainer.innerHTML = serviceList
    .map(
      (service) => `
        <div class="box">
          <div class="head-icons">
            <i class="ph ${service.icon}"></i>
            <span><i class="ph ph-arrow-down-right"></i></span>
          </div>

          <h3>${service.text}</h3>
          <span id="spacer"></span>
          <p>${service.para}</p>
        </div>
      `
    )
    .join("");
}

document.getElementById("download-cv").addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = "assets/cv/Karan_Bhavsar_CV.pdf";
  link.download = "Karan_Bhavsar_CV";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
