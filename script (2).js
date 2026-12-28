// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Reveal sections as they enter the viewport
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Subtle pointer-driven 3D card tilt (desktop)
const card = document.getElementById("tilt-card");
const visual = document.querySelector(".hero-visual");
if (window.matchMedia("(pointer:fine)").matches) {
  visual.addEventListener("mousemove", event => {
    const rect = visual.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 24 - 12}deg) rotateX(${y * -18 + 8}deg)`;
  });
  visual.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(-18deg) rotateX(10deg)";
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
