const projectList = [
  {
    id: 1,
    number: "01",
    title: "AI Chatbot",
    description:
      "An AI-powered chatbot that delivers real-time responses using natural language processing. Integrated with the Hugging Face Inference API, featuring dynamic message handling and an intuitive user interface.",
    techStack: ["HTML", "CSS", "JavaScript", "React.js", "Hugging Face API"],
    image: "assets/projects/chatbot.webp",
    liveLink: "https://karan-chatbot.netlify.app/",
    githubLink: "https://github.com/Karanb1106",
  },
  {
    id: 2,
    number: "02",
    title: "URL Shortener",
    description:
      "A full-stack URL shortener application that converts long URLs into short, shareable links. Built with Next.js and MongoDB, featuring fast redirection, secure URL validation, and a scalable backend.",
    techStack: ["Next.js", "Tailwind CSS", "MongoDB"],
    image: "assets/projects/url.webp",
    liveLink: "https://nextjs-urlshortner.vercel.app/",
    githubLink: "https://github.com/Karanb1106",
  },
  {
    id: 3,
    number: "03",
    title: "Food Delivery Website",
    description:
      "A responsive food delivery web application with restaurant listings, menu browsing, cart functionality, and order management.",
    techStack: ["React.js", "Tailwind CSS"],
    image: "assets/projects/foodweb.webp",
    liveLink: "https://karan-food-delivery.netlify.app/",
    githubLink: "https://github.com/Karanb1106",
  },
  {
    id: 4,
    number: "04",
    title: "Todo List Application",
    description:
      "A task management application using local storage for persistent tasks with a clean UI.",
    techStack: ["React.js", "Tailwind CSS"],
    image: "assets/projects/todo.webp",
    liveLink: "https://react-todo-gold-pi.vercel.app/",
    githubLink: "https://github.com/Karanb1106",
  },
];

const projects = document.querySelector(".projects");
let currentIndex = 0;

const renderProject = (index) => {
  const p = projectList[index];
  const prevDisabled = index === 0;
  const nextDisabled = index === projectList.length - 1;

  projects.innerHTML = `
    <div class="project-info glass-card">
      <h3>${p.number}</h3>
      <h4>${p.title}</h4>
      <p>${p.description}</p>

      <div class="tech-stack">
        ${p.techStack.map(t => `<span>${t}</span>`).join("")}
      </div>

      <hr />

      <div class="links">
        <a href="${p.liveLink}" target="_blank"><i class="ph ph-arrow-right"></i></a>
        <a href="${p.githubLink}" target="_blank"><i class="ph ph-github-logo"></i></a>
      </div>
    </div>

    <div class="carousel tilt-card">
      <img src="${p.image}" alt="${p.title}" />

      <div class="arrows">
        <a href="#" id="previous" class="${prevDisabled ? "disabled-btn" : ""}">
          <i class="ph ph-caret-left"></i>
        </a>
        <a href="#" id="next" class="${nextDisabled ? "disabled-btn" : ""}">
          <i class="ph ph-caret-right"></i>
        </a>
      </div>
    </div>
  `;

  document.getElementById("previous")?.addEventListener("click", e => {
    e.preventDefault();
    if (currentIndex > 0) renderProject(--currentIndex);
  });

  document.getElementById("next")?.addEventListener("click", e => {
    e.preventDefault();
    if (currentIndex < projectList.length - 1) renderProject(++currentIndex);
  });

  enable3DTilt();
};

renderProject(currentIndex);

/* ===== 3D Mouse Tilt Effect ===== */
function enable3DTilt() {
  const card = document.querySelector(".tilt-card");
  if (!card) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -15;
    const rotateY = ((x / rect.width) - 0.5) * 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
  });
}






// const projectList = [
//   {
//     id: 1,
//     number: "01",
//     title: "AI Chatbot",
//     description:
//       "An AI-powered chatbot that delivers real-time responses using natural language processing. Integrated with the Hugging Face Inference API, featuring dynamic message handling and an intuitive user interface.",
//     techStack: ["HTML", "CSS", "JavaScript", "React.js", "Hugging Face API"],
//     image: "assets/projects/chatbot.webp",
//     liveLink: "https://karan-chatbot.netlify.app/",
//     githubLink: "https://github.com/Karanb1106",
//   },
//   {
//     id: 2,
//     number: "02",
//     title: "URL Shortener",
//     description:
//       "A full-stack URL shortener application that converts long URLs into short, shareable links. Built with Next.js and MongoDB, featuring fast redirection, secure URL validation, and a scalable backend.",
//     techStack: ["Next.js", "Tailwind CSS", "MongoDB"],
//     image: "assets/projects/url.webp",
//     liveLink: "https://nextjs-urlshortner.vercel.app/",
//     githubLink: "https://github.com/Karanb1106",
//   },
//   {
//     id: 3,
//     number: "03",
//     title: "Food Delivery Website",
//     description:
//       "A responsive food delivery web application with restaurant listings, menu browsing, cart functionality, and order management. Focused on clean design, smooth user experience, and mobile responsiveness.",
//     techStack: ["React.js", "Tailwind CSS"],
//     image: "assets/projects/foodweb.webp",
//     liveLink: "https://karan-food-delivery.netlify.app/",
//     githubLink: "https://github.com/Karanb1106",
//   },
//   {
//     id: 4,
//     number: "04",
//     title: "Todo List Application",
//     description:
//       "A task management application that allows users to create, edit, delete, and complete tasks. Uses local storage to persist data and improve daily productivity with a simple, intuitive interface.",
//     techStack: ["React.js", "Tailwind CSS"],
//     image: "assets/projects/todo.webp",
//     liveLink: "https://react-todo-gold-pi.vercel.app/",
//     githubLink: "https://github.com/Karanb1106",
//   },
// ];

// const projects = document.querySelector(".projects");

// let currentIndex = 0;

// const renderProject = (index) => {
//   const projectContent = projectList[index];

//   const previousDisabled = currentIndex === 0;

//   const nextDisabled = currentIndex === projectList.length - 1;

//   projects.innerHTML = `
  
// <div class="project-info">
//             <h3>${projectContent?.number}</h3>
//             <h4>${projectContent?.title}</h4>
//             <p>
//               ${projectContent?.description}
//             </p>
//             <div class="tech-stack">
//                 ${projectContent?.techStack
//                   ?.map((tech, i) => {
//                     return `<span key=${i}>${tech}</span>`;
//                   })
//                   .join(",")}
//             </div>
//             <hr />

//             <div class="links">
//               <a href="${
//                 projectContent?.liveLink
//               }" target="_blank" rel="noopener noreferrer">

//                 <i class="ph ph-arrow-right"></i>
//               </a>
//               <a href="${
//                 projectContent?.githubLink
//               }" target="_blank" rel="noopener noreferrer">
//                 <i class="ph ph-github-logo"></i>
//               </a>
//             </div>
//           </div>
          
          
          
//           <div class="carousel">
//             <img src=${projectContent?.image} alt=${projectContent?.title} />

//             <div class="arrows">
//               <a href="#" id="previous" class=${
//                 previousDisabled ? "disabled-btn" : ""
//               }>
//                 <i class="ph ph-caret-left"></i>
//               </a>

//               <a href="#" id="next" class=${nextDisabled ? "disabled-btn" : ""}>
//                 <i class="ph ph-caret-right"></i>
//               </a>
//             </div>
//           </div>`;

//   document.getElementById("previous").addEventListener("click", (e) => {
//     e.preventDefault();

//     if (currentIndex > 0) {
//       currentIndex--;
//       renderProject(currentIndex);
//     }
//   });

//   document.getElementById("next").addEventListener("click", (e) => {
//     e.preventDefault();

//     if (currentIndex < projectList.length - 1) {
//       currentIndex++;
//       renderProject(currentIndex);
//     }
//   });
// };

// renderProject(currentIndex);
