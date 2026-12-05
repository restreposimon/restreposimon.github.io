// Simón Restrepo portfolio: navigation, theme, projects gallery and form validation.

// ---------- Data: projects and skills as arrays of objects ----------
const projects = [
  {
    title: "Grayson Martello-Livingston",
    category: "Website",
    type: "Real estate agent site",
    description: "Personal brand and listings site for a real estate agent, with a clean property showcase.",
    image: "images/project1.jpg",
    alt: "Desktop monitor showing the Grayson Martello-Livingston website, a rooftop pool over the Seattle skyline with the headline Thoughtful representation for the modern homeowner",
    link: "https://www.streamline-sys.com/project/grayson-martello-livingston"
  },
  {
    title: "Aced Homes",
    category: "Website",
    type: "Real estate brokerage",
    description: "Website for a team that flips homes into custom, one of a kind properties, built mobile first.",
    image: "images/project2.jpg",
    alt: "Laptop on a pedestal showing the Aced Homes website with the headline Changing the narrative on flips",
    link: "https://www.streamline-sys.com/project/aced-homes"
  },
  {
    title: "Lumi",
    category: "Software",
    type: "Booking web app",
    description: "Booking software I co-founded for salons and studios. It replaces WhatsApp scheduling with online booking and reminders.",
    image: "images/project3.jpg",
    alt: "Hand holding a foldable phone that shows the Lumi booking app in Spanish",
    link: "https://www.streamline-sys.com/project/lumi"
  },
  {
    title: "Rigo",
    category: "Website",
    type: "Artist portfolio",
    description: "Portfolio site for a photographer, built around a full width image grid.",
    image: "images/project4.jpg",
    alt: "Desktop monitor showing the Rigo portfolio, a grid of portrait photographs",
    link: "https://www.streamline-sys.com/project/rigo"
  }
];

const skills = [
  { name: "Web design", level: "Advanced" },
  { name: "Responsive layouts", level: "Advanced" },
  { name: "Brand identity", level: "Advanced" },
  { name: "JavaScript", level: "Intermediate" },
  { name: "Accessibility", level: "Intermediate" }
];

const STORAGE_KEYS = {
  theme: "portfolio-theme",
  projects: "portfolio-projects"
};

// ---------- Reusable helpers ----------

// Saves any value to localStorage as a JSON string.
function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Storage can be blocked in private mode; the page still works without it.
  }
}

// Reads a JSON string from localStorage and turns it back into data.
function loadData(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    return fallback;
  }
}

// ---------- Mobile dropdown navigation ----------
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
const navLinks = document.querySelectorAll(".nav-list a");

function setMenu(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "Close" : "Menu";
  primaryNav.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", function () {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

// Close the menu after choosing a link
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

// Escape closes the menu and returns focus to the button
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

// Highlight the nav link for the section currently on screen
const sections = document.querySelectorAll("main section[id]");

function highlightNav() {
  let current = "home";
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  navLinks.forEach(function (link) {
    const isCurrent = link.getAttribute("href") === "#" + current;
    link.classList.toggle("is-current", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", highlightNav, { passive: true });

// ---------- Dark / light theme toggle ----------
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

themeToggle.addEventListener("click", function () {
  const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
  applyTheme(nextTheme);
  saveData(STORAGE_KEYS.theme, { theme: nextTheme, savedAt: new Date().toISOString() });
});

// ---------- Skills list ----------
const skillList = document.getElementById("skill-list");

function renderSkills(list) {
  skillList.innerHTML = "";
  for (let i = 0; i < list.length; i++) {
    const item = document.createElement("li");
    item.textContent = list[i].name + " (" + list[i].level + ")";
    skillList.appendChild(item);
  }
}

// ---------- Projects gallery ----------
const projectGrid = document.getElementById("project-grid");
const projectCount = document.getElementById("project-count");
const filterButtons = document.querySelectorAll(".filter-btn");

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const image = document.createElement("img");
  image.src = project.image;
  // Small screens and 4-column desktop cards get the 480px file; the browser picks.
  image.srcset = project.image.replace(".jpg", "-480.jpg") + " 480w, " + project.image + " 720w";
  image.sizes = "(min-width: 1100px) 25vw, (min-width: 768px) 50vw, 100vw";
  image.alt = project.alt;
  image.width = 720;
  image.height = 900;
  image.loading = "lazy";
  image.decoding = "async";

  const body = document.createElement("div");
  body.className = "project-body";

  const heading = document.createElement("h3");
  heading.textContent = project.title;

  const meta = document.createElement("p");
  meta.className = "project-meta";
  meta.textContent = project.type;

  const text = document.createElement("p");
  text.textContent = project.description;

  const link = document.createElement("a");
  link.className = "btn btn-secondary";
  link.href = project.link;
  link.textContent = "View " + project.title + " case study";

  body.append(heading, meta, text, link);
  card.append(image, body);
  return card;
}

function renderProjects(list) {
  projectGrid.innerHTML = "";
  for (const project of list) {
    projectGrid.appendChild(createProjectCard(project));
  }
  const label = list.length === 1 ? " project" : " projects";
  projectCount.textContent = "Showing " + list.length + label;
}

function filterProjects(category) {
  const list = category === "all"
    ? allProjects
    : allProjects.filter(function (project) {
        return project.category === category;
      });
  renderProjects(list);
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (other) {
      other.classList.remove("is-active");
      other.setAttribute("aria-pressed", "false");
    });
    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");
    filterProjects(button.dataset.filter);
  });
});

// ---------- Contact form validation ----------
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const messageField = document.getElementById("message");
const charCount = document.getElementById("char-count");

function showError(field, errorId, message) {
  const errorElement = document.getElementById(errorId);
  errorElement.textContent = message;
  if (field) {
    field.setAttribute("aria-invalid", message ? "true" : "false");
  }
  return message === "";
}

function validateForm() {
  const name = form.elements["name"];
  const email = form.elements["email"];
  const service = form.elements["service"];
  const message = form.elements["message"];
  const consent = form.elements["consent"];
  const startDate = form.elements["start-date"];
  const budget = form.querySelector('input[name="budget"]:checked');

  let firstInvalid = null;
  const checks = [];

  let nameMessage = "";
  if (name.value.trim() === "") {
    nameMessage = "Please enter your name.";
  } else if (name.value.trim().length < 2) {
    nameMessage = "Your name needs at least 2 characters.";
  }
  checks.push([name, showError(name, "name-error", nameMessage)]);

  let emailMessage = "";
  if (email.value.trim() === "") {
    emailMessage = "Please enter your email.";
  } else if (!email.checkValidity()) {
    emailMessage = "Enter a valid email, like name@example.com.";
  }
  checks.push([email, showError(email, "email-error", emailMessage)]);

  const serviceMessage = service.value === "" ? "Choose what you need." : "";
  checks.push([service, showError(service, "service-error", serviceMessage)]);

  const budgetMessage = budget ? "" : "Choose a budget range.";
  const firstBudget = form.querySelector('input[name="budget"]');
  checks.push([firstBudget, showError(null, "budget-error", budgetMessage)]);

  let dateMessage = "";
  if (startDate.value) {
    const today = new Date().toISOString().slice(0, 10);
    if (startDate.value < today) {
      dateMessage = "Pick a date that is today or later.";
    }
  }
  checks.push([startDate, showError(startDate, "date-error", dateMessage)]);

  let messageText = "";
  if (message.value.trim().length < 10) {
    messageText = "Tell me a bit more (at least 10 characters).";
  }
  checks.push([message, showError(message, "message-error", messageText)]);

  const consentMessage = consent.checked ? "" : "Please check the box so I can reply.";
  checks.push([consent, showError(consent, "consent-error", consentMessage)]);

  for (const [field, isValid] of checks) {
    if (!isValid && !firstInvalid) {
      firstInvalid = field;
    }
  }
  return firstInvalid;
}

messageField.addEventListener("input", function () {
  charCount.textContent = messageField.value.length;
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const firstInvalid = validateForm();

  if (firstInvalid) {
    formStatus.className = "form-status failure";
    formStatus.textContent = "Please fix the highlighted fields.";
    firstInvalid.focus();
    return;
  }

  const firstName = form.elements["name"].value.trim().split(" ")[0];
  formStatus.className = "form-status success";
  formStatus.textContent = "Thanks, " + firstName + ". Your message is ready. This demo form does not send data anywhere.";
  form.reset();
  form.querySelectorAll('[aria-invalid="true"]').forEach(function (field) {
    field.setAttribute("aria-invalid", "false");
  });
  charCount.textContent = "0";
});

// ---------- Start up ----------
// Round trip the project data through JSON so the gallery renders from parsed data.
saveData(STORAGE_KEYS.projects, projects);
const allProjects = loadData(STORAGE_KEYS.projects, projects);

const savedTheme = loadData(STORAGE_KEYS.theme, null);
if (savedTheme) {
  applyTheme(savedTheme.theme);
}

const today = new Date().toISOString().slice(0, 10);
document.getElementById("start-date").min = today;

renderSkills(skills);
renderProjects(allProjects);
highlightNav();
