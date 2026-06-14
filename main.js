/* ═══════════════════════════════════════════
   MAIN.JS — Portfolio interactions
═══════════════════════════════════════════ */

// ────────────────────────────────────────
// 1. CURSOR AURA
// ────────────────────────────────────────
const aura = document.getElementById('cursorAura');
if (aura && window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    aura.style.left = e.clientX + 'px';
    aura.style.top  = e.clientY + 'px';
  });
} else if (aura) {
  aura.style.display = 'none';
}

// ────────────────────────────────────────
// 2. TYPING ANIMATION
// ────────────────────────────────────────
const typingEl   = document.getElementById('typingEl');
const typingWords = [
  'Landing pages',
  'SaaS dashboards',
  'Portfolio websites',
  'Design systems',
  'Mobile apps',
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimer;

function typeLoop() {
  const currentWord = typingWords[wordIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingEl.textContent = currentWord.slice(0, charIndex);

  let delay = isDeleting ? 60 : 90;

  if (!isDeleting && charIndex === currentWord.length) {
    delay = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex   = (wordIndex + 1) % typingWords.length;
    delay = 300;
  }

  typingTimer = setTimeout(typeLoop, delay);
}

if (typingEl) typeLoop();

// ────────────────────────────────────────
// 3. DARK / LIGHT THEME TOGGLE
// ────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const body        = document.body;

// Load saved preference
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

function setTheme(theme) {
  body.classList.remove('theme-dark', 'theme-light');
  body.classList.add('theme-' + theme);
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = body.classList.contains('theme-dark');
    setTheme(isDark ? 'light' : 'dark');
  });
}

// ────────────────────────────────────────
// 4. HAMBURGER MOBILE MENU
// ────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });
}

function closeMobileMenu() {
  if (mobileMenu) mobileMenu.classList.remove('open');
}

// Close on outside click
document.addEventListener('click', (e) => {
  if (mobileMenu && hamburger &&
      !mobileMenu.contains(e.target) &&
      !hamburger.contains(e.target)) {
    closeMobileMenu();
  }
});

// ────────────────────────────────────────
// 5. SCROLL SPY — active nav links
// ────────────────────────────────────────
const navLinks  = document.querySelectorAll('.navbar__link[data-section]');
const sections  = ['home', 'about', 'services', 'skills', 'projects', 'contact'];

function getActiveSection() {
  const scrollY = window.scrollY + 100;

  for (let i = sections.length - 1; i >= 0; i--) {
    const el = document.getElementById(sections[i]);
    if (el && el.offsetTop <= scrollY) {
      return sections[i];
    }
  }
  return sections[0];
}

function updateNav() {
  const active = getActiveSection();
  navLinks.forEach(link => {
    link.classList.toggle('navbar__link--active', link.dataset.section === active);
  });
}

window.addEventListener('scroll', updateNav, { passive: true });

// ────────────────────────────────────────
// 6. NAVBAR SHADOW ON SCROLL
// ────────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.style.boxShadow = window.scrollY > 20
      ? '0 4px 32px rgba(0,0,0,0.3)'
      : 'none';
  }
}, { passive: true });

// ────────────────────────────────────────
// 7. SCROLL REVEAL
// ────────────────────────────────────────
const revealEls = [
  ...document.querySelectorAll('.service-card'),
  ...document.querySelectorAll('.project-card'),
  ...document.querySelectorAll('.skills__item'),
  ...document.querySelectorAll('.skills__tool'),
  ...document.querySelectorAll('.about__content'),
  ...document.querySelectorAll('.about__image-wrap'),
  ...document.querySelectorAll('.contact__inner > *'),
  ...document.querySelectorAll('.section__title'),
];

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = (i * 60) % 400;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

// ────────────────────────────────────────
// 8. SKILL BAR ANIMATION
// ────────────────────────────────────────
const skillBars = document.querySelectorAll('.skills__bar');

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const pct = bar.dataset.pct || '0';
        bar.style.width = pct + '%';
        barObserver.unobserve(bar);
      }
    });
  },
  { threshold: 0.5 }
);

skillBars.forEach(bar => barObserver.observe(bar));

// ────────────────────────────────────────
// 9. CONTACT FORM SUBMISSION
// ────────────────────────────────────────
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('[type="submit"]');
    btn.textContent = '✓ Message sent!';
    btn.style.background = '#22c55e';
    btn.style.boxShadow = '0 0 24px rgba(34,197,94,0.4)';
    contactForm.classList.add('sent');

    setTimeout(() => {
      btn.innerHTML = 'Send Message <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="10" x2="16" y2="10"/><polyline points="12 6 16 10 12 14"/></svg>';
      btn.style.background = '';
      btn.style.boxShadow = '';
      contactForm.classList.remove('sent');
      contactForm.reset();
    }, 3200);
  });
}

// ────────────────────────────────────────
// 10. HERO CARD STACK 3D TILT
// ────────────────────────────────────────
const cardStack = document.querySelector('.hero__card-stack');

if (cardStack && window.matchMedia('(pointer: fine)').matches) {
  cardStack.addEventListener('mousemove', (e) => {
    const rect = cardStack.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    const rx = ((e.clientY - cy) / (rect.height / 2)) * -8;
    const ry = ((e.clientX - cx) / (rect.width  / 2)) *  8;
    cardStack.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });

  cardStack.addEventListener('mouseleave', () => {
    cardStack.style.transform = '';
    cardStack.style.transition = 'transform 0.5s ease';
  });

  cardStack.addEventListener('mouseenter', () => {
    cardStack.style.transition = 'transform 0.08s ease';
  });
}

// ────────────────────────────────────────
// 11. SMOOTH SCROLL (for older browsers)
// ────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
