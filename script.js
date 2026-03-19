// =====================
// HERO SLIDER
// =====================
const slides = document.querySelectorAll(".bcg");
const navButtons = document.querySelectorAll(".slider-navigation .nav-btn");
let currentIndex = 0;

function updateSlide(index) {
  slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
  navButtons.forEach((btn, i) => btn.classList.toggle("active", i === index));
}

navButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    currentIndex = index;
    updateSlide(index);
  });
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide(currentIndex);
}, 5000);


// =====================
// MOBILE FULL-SCREEN NAV
// =====================
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobile-nav");

function openNav() {
  hamburger.classList.add("open");
  mobileNav.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeNav() {
  hamburger.classList.remove("open");
  mobileNav.classList.remove("open");
  document.body.style.overflow = "";
}

hamburger.addEventListener("click", () => {
  mobileNav.classList.contains("open") ? closeNav() : openNav();
});

// Close on link click
document.querySelectorAll(".mobile-link").forEach(link => {
  link.addEventListener("click", closeNav);
});

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeNav();
});

// Close when clicking outside the nav links area
mobileNav.addEventListener("click", (e) => {
  if (e.target === mobileNav) closeNav();
});


// =====================
// SCROLL TO TOP
// =====================
const progressEl = document.getElementById("progress");

const calcScrollValue = () => {
  const pos = document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollValue = Math.round((pos * 100) / maxScroll);

  progressEl.style.display = pos > 100 ? "grid" : "none";
  progressEl.style.background = `conic-gradient(#4cbb17 ${scrollValue}%, #d7d7d7 ${scrollValue}%)`;
};

progressEl.addEventListener("click", () => {
  document.documentElement.scrollTop = 0;
});

window.addEventListener("scroll", calcScrollValue);
window.addEventListener("load", calcScrollValue);


// =====================
// CONTACT FORM VALIDATION
// =====================
function validateName() {
  const name = document.getElementById("contact-name").value.trim();
  const el = document.getElementById("name-error");

  if (!name) {
    el.innerHTML = '<i class="fa-solid fa-circle-exclamation" style="color:orange"></i> Name is required';
    return false;
  }
  if (!/^[A-Za-z]+\s[A-Za-z]+$/.test(name)) {
    el.innerHTML = '<i class="fa-solid fa-circle-xmark" style="color:red"></i> Enter your full name';
    return false;
  }
  el.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#4cbb17"></i>';
  return true;
}

function validateEmail() {
  const email = document.getElementById("contact-email").value.trim();
  const el = document.getElementById("email-error");

  if (!email) {
    el.innerHTML = '<i class="fa-solid fa-circle-exclamation" style="color:orange"></i> Email is required';
    return false;
  }
  if (!/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/.test(email)) {
    el.innerHTML = '<i class="fa-solid fa-circle-xmark" style="color:red"></i> Enter a valid email';
    return false;
  }
  el.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#4cbb17"></i>';
  return true;
}

function validateMessage() {
  const message = document.getElementById("contact-message").value;
  const el = document.getElementById("message-error");
  const required = 40;
  const left = required - message.length;

  if (left > 0) {
    el.innerHTML = `<span style="color:orange">${left} more characters required</span>`;
    return false;
  }
  el.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#4cbb17"></i>';
  return true;
}

function validateForm() {
  const valid = validateName() & validateEmail() & validateMessage();
  const submitEl = document.getElementById("submit-error");

  if (!valid) {
    submitEl.style.display = "block";
    submitEl.style.color = "#e53e3e";
    submitEl.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Please fix the errors above before submitting.';
    setTimeout(() => { submitEl.style.display = "none"; }, 3500);
    return false;
  }

  submitEl.style.display = "block";
  submitEl.style.color = "#4cbb17";
  submitEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message sent successfully!';
  return true;
}
