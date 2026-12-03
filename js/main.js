// ===== Mobile menu =====
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", false);
  })
);

// ===== Projects carousel arrows =====
const track = document.getElementById("track");
function scrollTrack(direction) {
  const card = track.querySelector(".card");
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
}
document.querySelector(".arrow.prev").addEventListener("click", () => scrollTrack(-1));
document.querySelector(".arrow.next").addEventListener("click", () => scrollTrack(1));

// Show the arrows only when there are more projects than fit on screen,
// and grey out an arrow when you're already at that end.
const prevBtn = document.querySelector(".arrow.prev");
const nextBtn = document.querySelector(".arrow.next");

function updateArrows() {
  const max = track.scrollWidth - track.clientWidth;
  const scrollable = max > 5;
  prevBtn.hidden = nextBtn.hidden = !scrollable;
  prevBtn.disabled = track.scrollLeft <= 5;
  nextBtn.disabled = track.scrollLeft >= max - 5;
}
track.addEventListener("scroll", updateArrows, { passive: true });
window.addEventListener("resize", updateArrows);
window.addEventListener("load", updateArrows);
updateArrows();

// ===== Highlight the nav link of the section in view =====
const links = document.querySelectorAll(".nav > a:not(.icon-chat)");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section[id]").forEach(s => observer.observe(s));

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
