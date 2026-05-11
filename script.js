const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const yearSlot = document.querySelector("[data-year]");
const copyEmailButton = document.querySelector("[data-copy-email]");
const progressBar = document.querySelector("[data-scroll-progress]");
const hero = document.querySelector("[data-hero]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateHeader() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 16);
}

function updateScrollEffects() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  const heroShift = Math.min(150, window.scrollY * 0.12);
  const heroFade = Math.max(0.4, 1 - window.scrollY / 720);

  if (progressBar) {
    progressBar.style.transform = `scaleX(${Math.min(1, progress)})`;
  }

  if (!prefersReducedMotion) {
    document.documentElement.style.setProperty("--hero-shift", `${heroShift}px`);
    document.documentElement.style.setProperty("--hero-fade", String(heroFade));
  }
}

function onScroll() {
  updateHeader();
  updateScrollEffects();
}

function closeMobileNav() {
  if (!mobileNav || !navToggle) return;
  mobileNav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", updateScrollEffects);
onScroll();

if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });
}

if (yearSlot) {
  yearSlot.textContent = new Date().getFullYear();
}

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    const email = copyEmailButton.dataset.email;

    try {
      await navigator.clipboard.writeText(email);
      copyEmailButton.textContent = "Email Copied";
    } catch {
      copyEmailButton.textContent = "Edit Email in HTML";
    }

    window.setTimeout(() => {
      copyEmailButton.textContent = "Copy Email";
    }, 1800);
  });
}

if (hero && !prefersReducedMotion) {
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty("--mx", `${x}%`);
    hero.style.setProperty("--my", `${y}%`);
  });
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px 18% 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
