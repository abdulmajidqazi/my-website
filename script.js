/*=========================================
    THEME: follows the system setting until the visitor picks one
=========================================*/

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function savedTheme() {
    try {
        const t = localStorage.getItem("theme");
        return t === "dark" || t === "light" ? t : null;
    } catch (e) { return null; }
}

function applyTheme(t) {
    root.setAttribute("data-theme", t);
    themeToggle.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#14122B" : "#F4F2FD");
}

themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) { }
    applyTheme(next);
});

/* If the visitor never chose, keep following their system when it changes */
systemDark.addEventListener("change", e => {
    if (!savedTheme()) applyTheme(e.matches ? "dark" : "light");
});

applyTheme(root.getAttribute("data-theme") || "light");

/*=========================================
    MOBILE MENU
=========================================*/

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/*=========================================
    SCROLL REVEAL
=========================================*/

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    reveals.forEach(el => io.observe(el));
} else {
    reveals.forEach(el => el.classList.add("show"));
}

/*=========================================
    CERTIFICATE PREVIEW MODAL
=========================================*/

const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const closeBtn = modal.querySelector(".close-modal");
let lastFocus = null;

function openModal(btn) {
    lastFocus = btn;
    modalImage.src = btn.dataset.image;
    modalImage.alt = btn.dataset.title || "Certificate";
    modalCaption.textContent = btn.dataset.title || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
}

function closeModal() {
    modal.hidden = true;
    modalImage.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
}

document.querySelectorAll(".view-image").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn));
});

closeBtn.addEventListener("click", closeModal);

modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
});

/*=========================================
    SCROLL: progress bar, back-to-top, active link
=========================================*/

const progressBar = document.getElementById("progressBar");
const backToTop = document.getElementById("backToTop");
const navLinks = document.querySelectorAll(".nav-links a");
const sectionIds = [...navLinks].map(a => a.getAttribute("href").slice(1));
const sectionEls = sectionIds.map(id => document.getElementById(id));

let ticking = false;

function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    progressBar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";

    backToTop.classList.toggle("visible", window.scrollY > 500);

    let current = "";
    sectionEls.forEach(sec => {
        if (sec && sec.getBoundingClientRect().top <= 140) current = sec.id;
    });
    navLinks.forEach(a => {
        const on = a.getAttribute("href") === "#" + current;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
    });

    ticking = false;
}

window.addEventListener("scroll", () => {
    if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
    }
}, { passive: true });

onScroll();

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
