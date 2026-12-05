const projects = [
  {title:"Garden Space Reservation", text:"A website used to reserve garden spaces.", image:"images/project1.jpg", alt:"Screenshot of the Garden Space Reservation page"},
  {title:"Early personal website prototype", text:"A website created to test features that would be useful in a complete website", image:"images/project2.jpg", alt:"Screenshot of the Early personal website prototype"},
  {title:"Personal Website", text:"This website itself is one of my projects, used to showcase my web design portfolio", image:"images/project3.jpg", alt:"Screenshot of the Personal Website showing a grid of projects"}
];

function renderProjects(list) {
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";
  for (const p of list) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<img src="${p.image}" width="600" height="400" loading="lazy" alt="${p.alt}"><div><h3>${p.title}</h3><p>${p.text}</p></div>`;
    gallery.appendChild(card);
  }
}
// JSON.stringify / JSON.parse demonstration
const projectJSON = JSON.stringify(projects, null, 2);
const parsedProjects = JSON.parse(projectJSON);
renderProjects(parsedProjects);

const jsonBtn = document.getElementById("json-btn");
const jsonOut = document.getElementById("json-out");
jsonBtn.addEventListener("click", () => {
  const show = jsonOut.hidden;
  jsonOut.hidden = !show;
  jsonOut.textContent = projectJSON;
  jsonBtn.setAttribute("aria-expanded", String(show));
  jsonBtn.textContent = show ? "Hide project data (JSON)" : "Show project data (JSON)";
});

// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("site-nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
});

// Theme toggle
const themeBtn = document.getElementById("theme-btn");
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}
let saved = "light";
try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
setTheme(saved);
themeBtn.addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// Form validation
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
function checkField(input, message) {
  const err = document.getElementById(input.id + "-err");
  const ok = input.checkValidity();
  err.textContent = ok ? "" : message;
  input.classList.toggle("invalid", !ok);
  input.setAttribute("aria-invalid", String(!ok));
  return ok;
}
form.addEventListener("submit", e => {
  e.preventDefault();
  const results = [
    checkField(form.name, "Error: enter your name (at least 2 characters)."),
    checkField(form.email, "Error: enter a valid email address, like name@example.com."),
    checkField(form.topic, "Error: choose a topic."),
    checkField(form.message, "Error: write a message of 10 to 500 characters."),
    checkField(form.agree, "Error: check the box to continue.")
  ];
  if (results.every(Boolean)) {
    status.textContent = `Thank you, ${form.name.value}. Your message was checked and is ready to send.`;
    form.reset();
  } else {
    status.textContent = "Please fix the errors above and try again.";
    form.querySelector(".invalid").focus();
  }
});