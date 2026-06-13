// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

navToggle?.addEventListener("click", () => {
  nav.classList.toggle("is-open");
});

// Close mobile nav when a link is clicked
nav?.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("is-open"));
});

// Header shadow on scroll
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = "0 8px 24px -18px rgba(10,77,140,.5)";
  } else {
    header.style.boxShadow = "none";
  }
});

// Simple form feedback (demo only)
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    if (!btn) return;
    const original = btn.textContent;
    btn.textContent = "Đã gửi! Cảm ơn bạn ✓";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      form.reset();
    }, 2500);
  });
});
