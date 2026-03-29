/* ============================================================
   PORTFOLIO JAVASCRIPT
   ============================================================ */

// ── Navbar scroll effect ──────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateActiveLink();
});

// ── Hamburger menu ────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger && hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// ── Active nav link on scroll ─────────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}

// ── Typing animation ──────────────────────────────────────────
const roles = ['Software Engineer', 'Full Stack Developer', 'Cloud Enthusiast', 'Open Source Contributor'];
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedRole');

function typeLoop() {
  if (!typedEl) return;
  const currentRole = roles[roleIdx];
  if (!deleting) {
    typedEl.textContent = currentRole.slice(0, ++charIdx);
    if (charIdx === currentRole.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = currentRole.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 55 : 90);
}
typeLoop();

// ── View More / Less for Certificates ────────────────────────
const viewMoreBtn   = document.getElementById('viewMoreBtn');
const hiddenCerts   = document.querySelectorAll('.cert-hidden');
let certsExpanded   = false;

viewMoreBtn && viewMoreBtn.addEventListener('click', () => {
  certsExpanded = !certsExpanded;
  hiddenCerts.forEach((card, i) => {
    if (certsExpanded) {
      card.classList.remove('cert-hidden');
      card.classList.add('cert-visible');
      card.style.animationDelay = `${i * 80}ms`;
    } else {
      card.classList.add('cert-hidden');
      card.classList.remove('cert-visible');
      card.style.animationDelay = '';
    }
  });
  viewMoreBtn.classList.toggle('expanded', certsExpanded);
  viewMoreBtn.innerHTML = certsExpanded
    ? '<i class="fa-solid fa-chevron-up"></i> Show Less'
    : '<i class="fa-solid fa-chevron-down"></i> View More Certificates';
});

// ── Scroll reveal animation ───────────────────────────────────
const revealEls = document.querySelectorAll(
  '.skill-card, .cert-card:not(.cert-hidden), .project-card, .timeline-card, .about-text, .contact-wrapper'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  revealObserver.observe(el);
});

// ── Contact form ──────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
contactForm && contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('sendMsgBtn');
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
  btn.style.background = '#10b981';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    btn.style.background = '';
    btn.style.color = '';
    contactForm.reset();
  }, 3000);
});

// ── Smooth scroll for anchor links ───────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (navLinks.classList.contains('open')) navLinks.classList.remove('open');
    }
  });
});
