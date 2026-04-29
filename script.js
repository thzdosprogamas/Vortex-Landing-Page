const header = document.querySelector(".header");
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector(".nav-menu");
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

function revealOnScroll() {
  reveals.forEach((item) => {
    const windowHeight = window.innerHeight;
    const elementTop = item.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      item.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

document.addEventListener("mousemove", (event) => {
  const heroVisual = document.querySelector(".hero-visual");

  if (!heroVisual) return;

  const x = (window.innerWidth / 2 - event.clientX) / 45;
  const y = (window.innerHeight / 2 - event.clientY) / 45;

  heroVisual.style.transform = `translate(${x}px, ${y}px)`;
});