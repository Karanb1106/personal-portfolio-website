const projectList = [
  {
    id: 1,
    number: "01",
    title: "Personal Portfolio Website",
    description:
      "A personal portfolio website showcasing my projects, skills, and experience. Designed with a responsive layout, smooth navigation, and clean UI to create a strong professional presence.",
    techStack: ["HTML", "CSS", "JavaScript"],
    image: "assets/projects/portfolio.png",
    liveLink: "https://karan-portfolio.netlify.app/",
    githubLink: "https://github.com/Karanb1106",
  },
  {
    id: 2,
    number: "02",
    title: "AI Chatbot",
    description:
      "An AI-powered chatbot that delivers real-time responses using natural language processing. Integrated with the Hugging Face Inference API, featuring dynamic message handling and an intuitive user interface.",
    techStack: ["HTML", "CSS", "JavaScript", "React.js", "Hugging Face API"],
    image: "assets/projects/chatbot.webp",
    liveLink: "https://karan-chatbot.netlify.app/",
    githubLink: "https://github.com/Karanb1106",
  },
  {
    id: 3,
    number: "03",
    title: "URL Shortener",
    description:
      "A full-stack URL shortener application that converts long URLs into short, shareable links. Built with Next.js and MongoDB, featuring fast redirection, secure URL validation, and a scalable backend.",
    techStack: ["Next.js", "Tailwind CSS", "MongoDB"],
    image: "assets/projects/url.webp",
    liveLink: "https://nextjs-urlshortner.vercel.app/",
    githubLink: "https://github.com/Karanb1106",
  },
  {
    id: 4,
    number: "04",
    title: "Food Delivery Website",
    description:
      "A responsive food delivery web application with restaurant listings, menu browsing, cart functionality, and order management. Focused on clean design, smooth user experience, and mobile responsiveness.",
    techStack: ["React.js", "Tailwind CSS"],
    image: "assets/projects/foodweb.webp",
    liveLink: "https://karan-food-delivery.netlify.app/",
    githubLink: "https://github.com/Karanb1106",
  },
  {
    id: 5,
    number: "05",
    title: "Todo List Application",
    description:
      "A task management application that allows users to create, edit, delete, and complete tasks. Uses local storage to persist data and improve daily productivity with a simple, intuitive interface.",
    techStack: ["React.js", "Tailwind CSS"],
    image: "assets/projects/todo.webp",
    liveLink: "https://react-todo-gold-pi.vercel.app/",
    githubLink: "https://github.com/Karanb1106",
  },
];

const projects = document.querySelector(".projects");

let currentIndex = 0;

const renderProject = (index) => {
  const projectContent = projectList[index];

  const previousDisabled = currentIndex === 0;

  const nextDisabled = currentIndex === projectList.length - 1;

  projects.innerHTML = `
  
<div class="project-info">
            <h3>${projectContent?.number}</h3>
            <h4>${projectContent?.title}</h4>
            <p>
              ${projectContent?.description}
            </p>
            <div class="tech-stack">
                ${projectContent?.techStack
                  ?.map((tech, i) => {
                    return `<span key=${i}>${tech}</span>`;
                  })
                  .join(",")}
            </div>
            <hr />

            <div class="links">
              <a href="${
                projectContent?.liveLink
              }" target="_blank" rel="noopener noreferrer">

                <i class="ph ph-arrow-right"></i>
              </a>
              <a href="${
                projectContent?.githubLink
              }" target="_blank" rel="noopener noreferrer">
                <i class="ph ph-github-logo"></i>
              </a>
            </div>
          </div>
          
          
          
          <div class="carousel">
            <img src=${projectContent?.image} alt=${projectContent?.title} />

            <div class="arrows">
              <a href="#" id="previous" class=${
                previousDisabled ? "disabled-btn" : ""
              }>
                <i class="ph ph-caret-left"></i>
              </a>

              <a href="#" id="next" class=${nextDisabled ? "disabled-btn" : ""}>
                <i class="ph ph-caret-right"></i>
              </a>
            </div>
          </div>`;

  document.getElementById("previous").addEventListener("click", (e) => {
    e.preventDefault();

    if (currentIndex > 0) {
      currentIndex--;
      renderProject(currentIndex);
    }
  });

  document.getElementById("next").addEventListener("click", (e) => {
    e.preventDefault();

    if (currentIndex < projectList.length - 1) {
      currentIndex++;
      renderProject(currentIndex);
    }
  });
};

renderProject(currentIndex);
