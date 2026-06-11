/* ============================================================
   PORTFOLIO JAVASCRIPT
   IT Undergraduate | Future Software Engineer
   ============================================================ */

(function () {
  "use strict";

  /* ── Loader ─────────────────────────────────────────────── */
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.getElementById("loader")?.classList.add("hidden");
    }, 1200);
  });

  /* ── Navbar scroll ──────────────────────────────────────── */
  const navbar = document.getElementById("navbar");
  const scrollTopBtn = document.getElementById("scroll-top");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    navbar?.classList.toggle("scrolled", y > 40);
    scrollTopBtn?.classList.toggle("visible", y > 300);
    updateActiveNav();
  });

  scrollTopBtn?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );

  /* ── Active nav highlight ───────────────────────────────── */
  function updateActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    let current = "";
    sections.forEach((s) => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle(
        "active",
        a.getAttribute("href") === "#" + current
      );
    });
  }

  /* ── Hamburger / Mobile Nav ─────────────────────────────── */
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");

  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    mobileNav?.classList.toggle("open");
    document.body.style.overflow = mobileNav?.classList.contains("open")
      ? "hidden"
      : "";
  });

  document.querySelectorAll(".mobile-nav a").forEach((a) => {
    a.addEventListener("click", () => {
      hamburger?.classList.remove("open");
      mobileNav?.classList.remove("open");
      document.body.style.overflow = "";
    });
  });

  /* ── Theme Toggle ───────────────────────────────────────── */
  const themeToggle = document.getElementById("theme-toggle");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const saved = localStorage.getItem("theme");

  if (saved === "light" || (!saved && !prefersDark)) {
    document.body.classList.add("light-mode");
    updateThemeIcon(true);
  }

  themeToggle?.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-mode");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    updateThemeIcon(isLight);
  });

  function updateThemeIcon(isLight) {
    const icon = themeToggle?.querySelector("i");
    if (icon) {
      icon.className = isLight ? "fas fa-moon" : "fas fa-sun";
    }
  }

  /* ── Typing Effect ──────────────────────────────────────── */
  const phrases = [
    "IT Undergraduate",
    "Intern QA Engineer",
    "Team Worker",
    "Problem Solver",
    "Open Source Enthusiast",
    "Frontend Developer",
  ];
  const typingEl = document.getElementById("typing-text");
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function typeLoop() {
    if (!typingEl) return;
    const current = phrases[phraseIdx];
    if (!deleting) {
      typingEl.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        return setTimeout(typeLoop, 2000);
      }
    } else {
      typingEl.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 60 : 110);
  }
  typeLoop();

  /* ── Animated Counters ──────────────────────────────────── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target + (el.dataset.suffix || "");
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current) + (el.dataset.suffix || "");
      }
    }, step);
  }

  /* ── Skill Bars ─────────────────────────────────────────── */
  let skillsAnimated = false;
  function animateSkills() {
    if (skillsAnimated) return;
    skillsAnimated = true;
    document.querySelectorAll(".skill-fill[data-width]").forEach((bar) => {
      bar.style.width = bar.dataset.width + "%";
    });
  }

  /* ── Intersection Observer ──────────────────────────────── */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        // Data-AOS elements
        if (entry.target.hasAttribute("data-aos")) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "none";
        }

        // Counters
        if (entry.target.classList.contains("stat-num")) {
          animateCounter(entry.target);
        }

        // Skills section
        if (entry.target.id === "skills") {
          animateSkills();
        }

        io.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  // Observe all animated elements
  document.querySelectorAll("[data-aos]").forEach((el) => {
    // Set initial state
    const dir = el.dataset.aos;
    el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    el.style.opacity = "0";
    if (dir === "fade-up") el.style.transform = "translateY(30px)";
    else if (dir === "fade-down") el.style.transform = "translateY(-30px)";
    else if (dir === "fade-left") el.style.transform = "translateX(30px)";
    else if (dir === "fade-right") el.style.transform = "translateX(-30px)";
    else if (dir === "zoom-in") el.style.transform = "scale(0.9)";
    io.observe(el);
  });

  document.querySelectorAll(".stat-num").forEach((el) => io.observe(el));

  const skillsSection = document.getElementById("skills");
  if (skillsSection) io.observe(skillsSection);

  /* ── Supabase ───────────────────────────────────────────── */
const _supabase = supabase.createClient(
  "https://yyuoblejhrcubamoaffz.supabase.co",   // ← your project URL
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5dW9ibGVqaHJjdWJhbW9hZmZ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExNjYxOTQsImV4cCI6MjA5Njc0MjE5NH0.yIzF7Zxr4s7nWAJ9CbaT29emaJcfEy8JhsnxnGTLNz4"                   // ← your anon/public key
);

/* ── Contact Form ───────────────────────────────────────── */
const contactForm = document.getElementById("contact-form");
const formSuccess = document.getElementById("form-success");

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector("button[type=submit]");
  const original = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
  btn.disabled = true;

  const { error } = await _supabase.from("contact_messages").insert({
    first_name: document.getElementById("fname").value.trim(),
    last_name:  document.getElementById("lname").value.trim(),
    email:      document.getElementById("email").value.trim(),
    subject:    document.getElementById("subject").value,
    message:    document.getElementById("message").value.trim(),
  });

  btn.innerHTML = original;
  btn.disabled = false;

  if (error) {
    alert("Something went wrong. Please try again.");
    console.error(error);
  } else {
    formSuccess?.classList.add("show");
    contactForm.reset();
    setTimeout(() => formSuccess?.classList.remove("show"), 4000);
  }
});
  /* ── Smooth scroll ──────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (href === "#") return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  /* ── Subtle parallax on hero orbs ──────────────────────── */
  let ticking = false;
  window.addEventListener("mousemove", (e) => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const orb1 = document.querySelector(".hero-orb-1");
      const orb2 = document.querySelector(".hero-orb-2");
      if (orb1 && orb2) {
        const x = (e.clientX / window.innerWidth - 0.5) * 25;
        const y = (e.clientY / window.innerHeight - 0.5) * 25;
        orb1.style.transform = `translate(${x}px, ${y}px)`;
        orb2.style.transform = `translate(${-x * 0.6}px, ${-y * 0.6}px)`;
      }
      ticking = false;
    });
  });

})();
