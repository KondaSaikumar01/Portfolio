// Smooth scroll to Projects
const viewProjectsBtn = document.getElementById("view-projects-btn");
const projectsSection = document.getElementById("projects");

if (viewProjectsBtn && projectsSection) {
  viewProjectsBtn.addEventListener("click", () => {
    projectsSection.scrollIntoView({ behavior: "smooth" });
  });
}

// Filter projects by type (all/ml/frontend)
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const type = card.getAttribute("data-type");
      if (filter === "all" || filter === type) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Set year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Simple performance log
window.addEventListener("load", () => {
  if (window.performance && window.performance.timing) {
    const timing = window.performance.timing;
    const domTime = timing.domContentLoadedEventEnd - timing.navigationStart;
    console.log("Approx. DOM Content Loaded (ms):", domTime);
  }
});
