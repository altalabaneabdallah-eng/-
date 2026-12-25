const searchInput = document.getElementById("courseSearch");
const cards = [...document.querySelectorAll(".course-card")];
const termButtons = [...document.querySelectorAll(".term")];
let activeTerm = "all";

function filterCourses() {
  const query = searchInput.value.trim().toLowerCase();
  cards.forEach((card) => {
    const matchesTerm = activeTerm === "all" || card.dataset.term === activeTerm;
    const matchesSearch = !query || card.dataset.search.toLowerCase().includes(query);
    card.classList.toggle("hidden", !(matchesTerm && matchesSearch));
  });
}

searchInput.addEventListener("input", filterCourses);

termButtons.forEach((button) => {
  button.addEventListener("click", () => {
    termButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeTerm = button.dataset.term;
    filterCourses();
  });
});

const toast = document.getElementById("toast");
document.querySelectorAll(".open-course").forEach((button) => {
  button.addEventListener("click", () => {
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  });
});

document.getElementById("filterBtn").addEventListener("click", () => {
  document.querySelector(".term-selector").scrollIntoView({ behavior: "smooth", block: "center" });
});
