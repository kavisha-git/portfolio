/* ============================================
   PORTFOLIO — Kavisha Rashmika Kalhara
   Main JavaScript Module
   ============================================ */

// ───────── EmailJS Configuration ─────────
// Replace these with your actual EmailJS credentials
// Sign up at: https://www.emailjs.com/
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

// Initialise EmailJS
if (typeof emailjs !== 'undefined') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

// ───────── DOM References ─────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ───────── Loading Screen ─────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = $('#loadingScreen');
    if (loader) loader.classList.add('hidden');
  }, 800);
});

// ───────── Particle Background ─────────
function createParticles(count = 55) {
  const container = $('#particles-canvas');
  if (!container) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.top  = `${Math.random() * 100}%`;
    p.style.animationDelay    = `${Math.random() * 22}s`;
    p.style.animationDuration = `${Math.random() * 12 + 16}s`;
    container.appendChild(p);
  }
}
createParticles();

// ───────── Typing Effect ─────────
const typingPhrases = [
  'Computer Engineering Student',
  'Robotics Enthusiast',
  'Embedded Systems Developer',
  'Computer Vision Explorer',
  'Problem Solver & Innovator',
];

let phraseIdx = 0;
let charIdx   = 0;
let deleting  = false;

function typeLoop() {
  const current = typingPhrases[phraseIdx];
  const el = $('#typedText');
  if (!el) return;

  if (deleting) {
    charIdx--;
    el.textContent = current.substring(0, charIdx);
  } else {
    charIdx++;
    el.textContent = current.substring(0, charIdx);
  }

  if (!deleting && charIdx === current.length) {
    setTimeout(() => { deleting = true; typeLoop(); }, 2200);
    return;
  }

  if (deleting && charIdx === 0) {
    deleting = false;
    phraseIdx = (phraseIdx + 1) % typingPhrases.length;
  }

  setTimeout(typeLoop, deleting ? 40 : 90);
}
setTimeout(typeLoop, 1200);

// ───────── Smooth Scroll ─────────
$$('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = $(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ───────── Navbar Scroll Effect ─────────
const navbar = $('#navbar');

function handleNavScroll() {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });

// ───────── Active Nav Link Highlight ─────────
const navLinksAll = $$('.nav-links a');
const sectionsList = $$('section[id]');

function highlightActiveLink() {
  const scrollY = window.scrollY + 200;
  sectionsList.forEach((sec) => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinksAll.forEach((a) => a.classList.remove('active'));
      const active = $(`.nav-links a[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}
window.addEventListener('scroll', highlightActiveLink, { passive: true });

// ───────── Counter Animation ─────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  let current  = 0;
  const step   = Math.max(1, Math.ceil(target / 60));

  function tick() {
    current += step;
    if (current >= target) {
      el.textContent = target + '+';
      return;
    }
    el.textContent = current;
    requestAnimationFrame(tick);
  }
  tick();
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const num = entry.target.querySelector('.stat-number');
        if (num && num.textContent === '0') animateCounter(num);
      }
    });
  },
  { threshold: 0.4 }
);

$$('.stat-card').forEach((card) => counterObserver.observe(card));

// ───────── Skill Bars Animation ─────────
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.skill-fill').forEach((bar) => {
          const w = bar.dataset.width;
          setTimeout(() => { bar.style.width = w + '%'; }, 200);
        });
      }
    });
  },
  { threshold: 0.35 }
);

$$('.skill-category').forEach((cat) => skillObserver.observe(cat));

// ───────── Reveal-on-Scroll ─────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.08 }
);

$$('.reveal').forEach((el) => revealObserver.observe(el));

// ───────── Theme Toggle ─────────
const themeToggleBtn = $('#themeToggle');
const themeIcon      = $('#themeIcon');
const htmlEl         = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
if (savedTheme === 'light') {
  themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeToggleBtn.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';

  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);

  if (next === 'light') {
    themeIcon.classList.replace('fa-moon', 'fa-sun');
  } else {
    themeIcon.classList.replace('fa-sun', 'fa-moon');
  }
});

// ───────── Mobile Drawer ─────────
const hamburger     = $('#hamburger');
const mobileDrawer  = $('#mobileDrawer');
const drawerOverlay = $('#drawerOverlay');

function toggleDrawer() {
  hamburger.classList.toggle('open');
  mobileDrawer.classList.toggle('open');
  drawerOverlay.classList.toggle('visible');
}

function closeDrawer() {
  hamburger.classList.remove('open');
  mobileDrawer.classList.remove('open');
  drawerOverlay.classList.remove('visible');
}

hamburger.addEventListener('click', toggleDrawer);
drawerOverlay.addEventListener('click', closeDrawer);
$$('.mobile-drawer a').forEach((link) => link.addEventListener('click', closeDrawer));

// ───────── Scroll-to-Top Button ─────────
const scrollTopBtn = $('#scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 600) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ───────── Resume Download ─────────
const downloadBtn = $('#downloadResume');
if (downloadBtn) {
  downloadBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Resume download — link your actual resume PDF here!\n\nReplace the href with the path to your resume file.');
    // Example: window.open('resume.pdf', '_blank');
  });
}

// ───────── Contact Form (EmailJS) ─────────
const contactForm = $('#contactForm');
const submitBtn   = $('#submitBtn');
const formStatus  = $('#formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = $('#name').value;
  const email   = $('#email').value;
  const subject = $('#subject').value;
  const message = $('#message').value;

  // Disable button
  submitBtn.disabled  = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  formStatus.style.display = 'none';
  formStatus.className     = 'form-status';

  const params = {
    from_name:  name,
    from_email: email,
    subject:    subject,
    message:    message,
    to_name:    'Kavisha Rashmika Kalhara',
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
    .then(() => {
      formStatus.textContent = `Thank you, ${name}! Your message has been sent. I'll get back to you at ${email} soon.`;
      formStatus.className   = 'form-status success';
      contactForm.reset();
    })
    .catch(() => {
      formStatus.textContent = 'Oops! Something went wrong. Please try again or email me directly at kavisha@eng.pdn.ac.lk';
      formStatus.className   = 'form-status error';
    })
    .finally(() => {
      submitBtn.disabled  = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      setTimeout(() => {
        formStatus.style.display = 'none';
        formStatus.className     = 'form-status';
      }, 6000);
    });
});
