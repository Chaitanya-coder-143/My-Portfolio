const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");
menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("open");
  menuBtn.innerHTML = navbar.classList.contains("open") ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
});
navbar.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navbar.classList.remove("open");
  menuBtn.innerHTML = '<i class="bx bx-menu"></i>';
}));

// Typing effect
const roles = ["Data Analyst", "Dashboard Designer", "SQL Enthusiast", "Insight Storyteller"];
const typing = document.querySelector(".typing");
let r = 0, c = 0, del = false;
function tick() {
  const word = roles[r];
  c += del ? -1 : 1;
  typing.textContent = word.substring(0, c);
  let speed = del ? 60 : 120;
  if (!del && c === word.length) { del = true; speed = 1500; }
  if (del && c === 0) { del = false; r = (r + 1) % roles.length; speed = 400; }
  setTimeout(tick, speed);
}
tick();

// Reveal on scroll + skill bars
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("show");
      e.target.querySelectorAll("[data-w]").forEach((el) => (el.style.width = el.dataset.w));
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Active nav link
const ids = ["home", "about", "skills", "projects", "contact"];
window.addEventListener("scroll", () => {
  let current = "home";
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (window.scrollY >= el.offsetTop - 150) current = id;
  });
  navbar.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

// Contact form

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const submitButton = contactForm.querySelector("button[type='submit']");
  const originalText = submitButton.textContent;

  submitButton.textContent = "Sending...";
  submitButton.disabled = true;

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: {
        Accept: "application/json"
      }
    });

    if (response.ok) {
      alert("Thank you! Your message has been sent successfully.");
      contactForm.reset();
    } else {
      const data = await response.json();
      alert(data.errors
        ? data.errors.map(error => error.message).join("\n")
        : "Message could not be sent. Please try again.");
    }

  } catch (error) {
    alert("Network error. Please check your internet connection.");
  }

  submitButton.textContent = originalText;
  submitButton.disabled = false;
});
