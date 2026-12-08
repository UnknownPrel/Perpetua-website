// main.js: runs on every page
const header = document.querySelector("header");
const toggle = document.querySelector(".nav-toggle");

// Mobile menu: open and close the navigation
function setMenu(open) {
  header.classList.toggle("nav-open", open);
  toggle.setAttribute("aria-expanded", open);
}
toggle.addEventListener("click", () => setMenu(!header.classList.contains("nav-open")));
document.querySelectorAll("nav a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Header gets a shadow after scrolling
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Scroll reveal: elements with .reveal fade in when they enter the screen
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}
