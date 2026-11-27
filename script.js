
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// DARK AND LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  const lightMode =
    document.body.classList.contains("light-theme");

  themeToggle.textContent = lightMode ? "☾" : "☼";
});

// TYPING ANIMATION
const typedRole = document.getElementById("typedRole");

const roles = [
  "Computer Science Student",
  "Frontend Developer",
  "Creative Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  typedRole.textContent =
    currentRole.substring(0, charIndex);

  if (!deleting && charIndex < currentRole.length) {
    charIndex++;
    setTimeout(typeEffect, 100);
  }
  else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 50);
  }
  else {
    deleting = !deleting;

    if (!deleting) {
      roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeEffect, deleting ? 1200 : 400);
  }
}

if (!window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches) {
  typeEffect();
} else {
  typedRole.textContent = roles[0];
}

// ADD SCROLL REVEAL ANIMATIONS
const animatedElements = document.querySelectorAll(
  ".section-heading, .about-grid, .skill-card, " +
  ".timeline-card, .project-card, .cert-card, " +
  ".contact-grid, .hero-copy, .hero-image"
);

animatedElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  animatedElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  animatedElements.forEach(element => {
    element.classList.add("visible");
  });
}

// ANIMATED SKILL PROGRESS BARS
const skillSection = document.getElementById("skills");
const progressBars = document.querySelectorAll(
  ".progress span"
);

function animateSkills() {
  progressBars.forEach(bar => {
    bar.style.width = bar.dataset.width;
  });
}

if ("IntersectionObserver" in window) {
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      if (entries[0].isIntersecting) {
        animateSkills();
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );

  skillObserver.observe(skillSection);
} else {
  animateSkills();
}

// CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name")
    .value.trim();

  const email = document.getElementById("email")
    .value.trim();

  const message = document.getElementById("message")
    .value.trim();

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    showMessage(
      "Please enter a valid name.",
      "error"
    );
    return;
  }

  if (!emailPattern.test(email)) {
    showMessage(
      "Please enter a valid email address.",
      "error"
    );
    return;
  }

  if (message.length < 10) {
    showMessage(
      "Message must contain at least 10 characters.",
      "error"
    );
    return;
  }

  showMessage(
    "Your details are valid! This demo does not send real emails.",
    "success"
  );

  contactForm.reset();
});

function showMessage(message, type) {
  formStatus.textContent = message;
  formStatus.className = "form-status " + type;
}

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();
