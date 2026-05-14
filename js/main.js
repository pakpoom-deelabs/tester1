/* ===================================
   Navbar — scroll & mobile
=================================== */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navOverlay = document.getElementById("navOverlay");

window.addEventListener(
  "scroll",
  () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 60);
  },
  { passive: true },
);

function openMenu() {
  hamburger?.classList.add("active");
  navMenu?.classList.add("open");
  navOverlay?.classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeMenu() {
  hamburger?.classList.remove("active");
  navMenu?.classList.remove("open");
  navOverlay?.classList.remove("active");
  document.body.style.overflow = "";
}

hamburger?.addEventListener("click", () => {
  navMenu?.classList.contains("open") ? closeMenu() : openMenu();
});
navOverlay?.addEventListener("click", closeMenu);
document
  .querySelectorAll(".nav-link")
  .forEach((l) => l.addEventListener("click", closeMenu));

/* ===================================
   Hero parallax + load animation
=================================== */
const hero = document.querySelector(".hero");
const heroBg = document.querySelector(".hero-bg");

if (hero) {
  setTimeout(() => hero.classList.add("loaded"), 100);
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < window.innerHeight && heroBg) {
        heroBg.style.transform = `scale(1) translateY(${window.scrollY * 0.28}px)`;
      }
    },
    { passive: true },
  );
}

document.querySelector(".hero-scroll")?.addEventListener("click", () => {
  window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
});

/* ===================================
   Intersection Observer — fade-up
=================================== */
const fadeEls = document.querySelectorAll(".fade-up");
if (fadeEls.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );
  fadeEls.forEach((el) => io.observe(el));
}

/* ===================================
   Category / filter tabs
=================================== */
document.querySelectorAll(".cat-tag").forEach((tag) => {
  tag.addEventListener("click", () => {
    tag
      .closest(".categories-inner")
      ?.querySelectorAll(".cat-tag")
      .forEach((t) => t.classList.remove("active"));
    tag.classList.add("active");
  });
});
document.querySelectorAll(".filter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    tab
      .closest(".filter-tabs")
      ?.querySelectorAll(".filter-tab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

/* ===================================
   Newsletter form feedback
=================================== */
document.querySelectorAll(".newsletter-form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector(".newsletter-input");
    const btn = form.querySelector(".newsletter-btn");
    if (!input?.value.trim()) return;
    const orig = btn.textContent;
    btn.textContent = "สมัครแล้ว ✓";
    btn.style.background = "#27ae60";
    input.value = "";
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = "";
    }, 3500);
  });
});

/* ===================================
   Contact form feedback
=================================== */
document.querySelector(".contact-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = e.target.querySelector(".submit-btn");
  const orig = btn.textContent;
  btn.textContent = "ส่งข้อความแล้ว ✓";
  btn.style.background = "#27ae60";
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = "";
    e.target.reset();
  }, 4000);
});

/* ===================================
   Search toggle (mobile)
=================================== */
document.querySelector(".search-btn")?.addEventListener("click", () => {
  const input = document.querySelector(".search-input");
  input?.focus();
});

/* ===================================
   Smooth active nav highlighting
=================================== */
const currentPath = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-link").forEach((link) => {
  const href = link.getAttribute("href");
  if (href === currentPath || (currentPath === "" && href === "index.html")) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});
