/* =============================================
   SATHYA SAI MINI BANK — script.js  (v2)
   ============================================= */

// ---- DOM References ----
const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');
const navItems   = document.querySelectorAll('.nav-link');
const sections   = document.querySelectorAll('section[id]');
const revealEls  = document.querySelectorAll('.reveal');
const contactBtn = document.getElementById('contactBtn');
const toast      = document.getElementById('toast');


/* ==============================================
   1. STICKY NAVBAR — shadow on scroll
   ============================================== */
function handleNavbarScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });


/* ==============================================
   2. HAMBURGER — mobile menu toggle
   ============================================== */
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(7.5px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7.5px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close on nav link click
navItems.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});


/* ==============================================
   3. ACTIVE NAV LINK — highlight on scroll
   ============================================== */
function updateActiveNavLink() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
      });
    }
  });
}
window.addEventListener('scroll', updateActiveNavLink, { passive: true });


/* ==============================================
   4. SCROLL REVEAL ANIMATION
   ============================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealEls.forEach(el => revealObserver.observe(el));


/* ==============================================
   5. CONTACT BUTTON — toast notification
   ============================================== */
let toastTimer = null;
function showToast() {
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4000);
}
contactBtn.addEventListener('click', showToast);
toast.addEventListener('click', () => { toast.classList.remove('show'); clearTimeout(toastTimer); });


/* ==============================================
   6. SMOOTH SCROLL for anchor links
   ============================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 70;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }
  });
});


/* ==============================================
   7. INIT
   ============================================== */
document.addEventListener('DOMContentLoaded', () => {
  handleNavbarScroll();
  updateActiveNavLink();
});