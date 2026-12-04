const projects = [
  { title: "Bio Page", description: "My first HTML and CSS page." },
  { title: "Responsive Nav", description: "A flexbox nav bar that adapts.",category:"HTML" },
  { title: "Grid Gallery", description: "Cards laid out with CSS Grid.",category:"CSS" },
  { title: "Contact Form", description: "A form with validation.",category:"HTML" },
  { title: "My New Project", description: "Testing if it works." },
];
 
const grid = document.querySelector("#projectsGrid");
 function showProjects(filter) {
  grid.innerHTML = "";
  projects.forEach(function(project) {
    if (filter === "All" || project.category === filter) {
      const card = document.createElement("div");
      card.className = "project-card";
      card.innerHTML = "<h3>" + project.title + "</h3><p>" + project.description + "</p>";
      grid.appendChild(card);
    }
  });
}
showProjects("All");

document.querySelectorAll("[data-filter]").forEach(function(btn) {
  btn.addEventListener("click", function() {
    showProjects(btn.dataset.filter);
  });
});  


const form = document.querySelector("#contactForm");
const message = document.querySelector("#formMessage");
 
form.addEventListener("submit", function (event) {
  event.preventDefault();
 
  const name = document.querySelector("#name").value.trim();
  const text = document.querySelector("#message").value.trim();
 
  if (name === "" || text.length < 10) {
    message.textContent = "Please enter your name and a message of at least 10 characters.";
    return;
  }
 
  message.textContent = "Thanks, " + name + "! Your message was received.";
  form.reset();
});
const msgBox = document.querySelector("#message");
const counter = document.querySelector("#charCount");

msgBox.addEventListener("input", function() {
  counter.textContent = msgBox.value.length + " characters";
});
document.querySelector("#darkBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});
