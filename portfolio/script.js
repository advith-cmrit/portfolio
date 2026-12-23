// Update these lists to keep the project and skills sections current.
const PROJECTS = [
  {
    name: "Digital Ordering and Delivery Tracking",
    about: "A food ordering experience with a cart, form validation, and simulated order tracking.",
    stack: "HTML · CSS · JavaScript",
    link: "https://github.com/advith-cmrit/Digital-Ordering-and-Delivery-Tracking",
  },
  {
    name: "Online Portfolio",
    about: "A responsive digital resume that makes skills, experience, and project work easy to explore and update.",
    stack: "HTML5 · CSS3 · JavaScript",
  },
  {
    name: "Restaurant AI Chatbot",
    about: "A chatbot concept for restaurant questions, menu browsing, orders, and table reservations.",
    stack: "Python · Flask/Django · NLTK/Transformers · MySQL",
  },
];

const SKILLS = {
  Languages: "Python, JavaScript, SQL",
  Web: "HTML5, CSS3, REST APIs",
  Databases: "MongoDB, MySQL",
  "Data and BI": "Power BI, Tableau, Excel",
  Concepts: "Data structures and algorithms, OOP",
  Tools: "GitHub, VS Code, Windows, Ubuntu",
};

const createElement = (tag, text, className) => {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
};

const projectList = document.getElementById("projectList");
PROJECTS.forEach((project) => {
  const card = createElement("article", "", "project-card");
  const meta = createElement("div", "", "project-meta");
  card.append(createElement("h3", project.name), createElement("p", project.about));
  meta.append(createElement("span", project.stack));

  if (project.link) {
    const link = createElement("a", "View code ↗", "project-link");
    link.href = project.link;
    meta.append(link);
  }

  card.append(meta);
  projectList.append(card);
});

const skillList = document.getElementById("skillList");
Object.entries(SKILLS).forEach(([group, list]) => {
  const item = createElement("div", "", "skill-group");
  item.append(createElement("dt", group), createElement("dd", list));
  skillList.append(item);
});

const themeToggle = document.getElementById("theme");
const themePreference = window.matchMedia("(prefers-color-scheme: dark)");
const savedTheme = localStorage.getItem("portfolio-theme");
let hasThemePreference = savedTheme === "dark" || savedTheme === "light";

function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  themeToggle.textContent = dark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(dark));
}

setTheme(hasThemePreference ? savedTheme === "dark" : themePreference.matches);
themeToggle.addEventListener("click", () => {
  const dark = !document.documentElement.classList.contains("dark");
  setTheme(dark);
  localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  hasThemePreference = true;
});
themePreference.addEventListener("change", (event) => {
  if (!hasThemePreference) setTheme(event.matches);
});
