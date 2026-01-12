/* ================= ABOUT TABS ================= */

const aboutTabs = document.querySelectorAll(".sidebar .tabs .tab");
const aboutContents = document.querySelectorAll(".tab-content");

let experienceLoaded = false;
let educationLoaded = false;
let skillsLoaded = false;
let aboutmeLoaded = false;

/* Default active tab */
document.addEventListener("DOMContentLoaded", () => {
  if (aboutTabs.length) {
    aboutTabs[0].classList.add("active");
    aboutContents[0].classList.add("active");

    // Load About Me by default
    loadAboutMe();
    aboutmeLoaded = true;
  }
});

aboutTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    /* remove active */
    aboutTabs.forEach((t) => t.classList.remove("active"));
    aboutContents.forEach((c) => c.classList.remove("active"));

    /* add active */
    tab.classList.add("active");
    const activeTab = tab.dataset.section;
    const activeContent = document.getElementById(activeTab);
    if (activeContent) activeContent.classList.add("active");

    /* load data only once */
    if (activeTab === "experience" && !experienceLoaded) {
      loadExperience();
      experienceLoaded = true;
    }

    if (activeTab === "education" && !educationLoaded) {
      loadEducation();
      educationLoaded = true;
    }

    if (activeTab === "skills" && !skillsLoaded) {
      loadSkills();
      skillsLoaded = true;
    }

    if (activeTab === "about-me" && !aboutmeLoaded) {
      loadAboutMe();
      aboutmeLoaded = true;
    }
  });
});

/* ================= ABOUT ME ================= */

function loadAboutMe() {
  const myInfo = document.querySelector(".my-info");
  if (!myInfo) return;

  const infoList = [
    { id: 1, key: "Name :", value: "Karan Ajay Bhavsar" },
    { id: 2, key: "Country :", value: "India" },
    { id: 3, key: "Industry :", value: "Software & IT" },
    { id: 4, key: "Experience :", value: "Fresher" },
    {
      id: 5,
      key: "Address :",
      value: "Krishi Nagar, College Road, Nashik - Maharashtra",
    },
  ];

  myInfo.innerHTML = infoList
    .map(
      (ele) => `
      <div class="info-box">
        <span>${ele.key}</span>
        <span>${ele.value}</span>
      </div>
    `
    )
    .join("");
}

/* ================= SKILLS ================= */

function loadSkills() {
  const skillsContainer = document.querySelector(".skills-list");
  if (!skillsContainer) return;

  const skillsList = [
    { id: 1, name: "HTML", icon: "assets/skills/html.png" },
    { id: 2, name: "CSS", icon: "assets/skills/css.png" },
    { id: 3, name: "JavaScript", icon: "assets/skills/js.png" },
    { id: 4, name: "React.js", icon: "assets/skills/react.png" },
    { id: 5, name: "Tailwind CSS", icon: "assets/skills/tailwind.png" },
    { id: 6, name: "Bootstrap", icon: "assets/skills/bootstrap.png" },
    { id: 7, name: "Node.js", icon: "assets/skills/node.png" },
    { id: 8, name: "Express.js", icon: "assets/skills/express.png" },
    { id: 9, name: "MongoDB", icon: "assets/skills/mongodb.png" },
    { id: 10, name: "MySQL", icon: "assets/skills/mysql.png" },
    { id: 11, name: "Git & GitHub", icon: "assets/skills/git.png" },
    { id: 12, name: "REST APIs", icon: "assets/skills/api.png" },
  ];

  skillsContainer.innerHTML = skillsList
    .map(
      (skill) => `
      <div class="skill-box" title="${skill.name}">
        <img src="${skill.icon}" alt="${skill.name}" loading="lazy" />
        <span>${skill.name}</span>
      </div>
    `
    )
    .join("");
}

/* ================= EXPERIENCE ================= */

function loadExperience() {
  const container = document.querySelector(".experience-list");
  if (!container) return;

  const experienceList = [
    {
      year: "14 Jan 2026 - 14 Feb 2026",
      position: "Full Stack Developer",
      company: "MainCrafts Technologies",
      details:
        "Worked on full-stack web development, contributing to responsive UI, API integration, and team-based project delivery.",
    },

    {
      year: "15 Nov 2025 - 15 May 2026  (6 Months)",
      position: "Full Stack Developer",
      company: "Codec Technologies",
      details:
        "Developed scalable web applications using modern frontend and backend technologies in an agile team environment.",
    },

    {
      year: "Sep 2024 - Oct 2024",
      position: "Frontend Developer",
      company: "Cognifyz Technologies",
      details:
        "Built responsive and interactive user interfaces with HTML, CSS, and JavaScript, focusing on clean design and usability.",
    },
  ];

  container.innerHTML = experienceList
    .map(
      (exp) => `
      <div class="experience-box">
        <h4>${exp.year}</h4>
        <h3>${exp.position}</h3>
        <p class="with-bullet">${exp.company}</p>
        <p>${exp.details}</p>
      </div>
    `
    )
    .join("");
}

/* ================= EDUCATION ================= */

function loadEducation() {
  const container = document.querySelector(".education-list");
  if (!container) return;

  const educationList = [
    {
      date: "2023 - 2027",
      degree: "Bachelor of Engineering (IT)",
      institution: "MVP's KBT College of Engineering, Nashik",
      details:
        " Focused on web development, programming fundamentals, and problem solving through real-world projects.",
    },
    {
      date: "2022 - 2023",
      degree: "HSC",
      institution: "Moolji Jaitha College Of Arts and Science, Jalgaon",
      details:
        "Science stream with strong foundation in mathematics and logical thinking.",
    },
    {
      date: "2020 - 2021",
      degree: "SSC",
      institution: "Lalji Narayanji Sarvjanik Vidyalaya, Jalgaon",
      details: "Developed early interest in computers and technology.",
    },
  ];

  container.innerHTML = educationList
    .map(
      (edu) => `
      <div class="experience-box">
        <h4>${edu.date}</h4>
        <h3>${edu.degree}</h3>
        <p class="with-bullet">${edu.institution}</p>
        <p>${edu.details}</p>
      </div>
    `
    )
    .join("");
}
