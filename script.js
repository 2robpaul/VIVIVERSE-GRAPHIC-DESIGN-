// VividVerse Website Script
// Adds smooth scrolling, sticky header, animations, and form interactivity.

document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for nav links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      const targetId = link.getAttribute("href");
      if (targetId.length > 1) {
        e.preventDefault();
        document.querySelector(targetId).scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Sticky header effect
  const header = document.querySelector("header");
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      });
    },
    { threshold: 0.1 }
  );

  const hero = document.querySelector(".hero");
  if (hero) observer.observe(hero);

  // Simple form submission (no backend)
  const form = document.querySelector("form");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.querySelector('input[type="text"]').value.trim();
      alert(`Thanks, ${name || "there"}! Your message has been received.`);
      form.reset();
    });
  }

  // Fade-in animation for service cards and portfolio items
  const faders = document.querySelectorAll(".card, .work");
  const appearOnScroll = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          appearOnScroll.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  faders.forEach(el => appearOnScroll.observe(el));
});

// Inject minor animation styles for JS-based effects
document.head.insertAdjacentHTML(
  "beforeend",
  `
  <style>
    header.scrolled {
      background: rgba(15,23,36,0.85);
      backdrop-filter: blur(8px);
      transition: background 0.3s ease;
    }
    .visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .card, .work {
      opacity: 0;
      transform: translateY(20px);
    }
  </style>
  `
);
