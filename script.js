// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── HAMBURGER ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('mobile-open');
});

// ── SMOOTH NAV ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    document.querySelector('.nav-links').classList.remove('mobile-open');
  });
});

// ── ACTIVE NAV ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 120) current = sec.id; });
  navLinks.forEach(a => { a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--white)' : ''; });
});

// ── FADE IN ON SCROLL ──
const fadeEls = document.querySelectorAll('.service-card, .product-card, .class-card, .pillar, .founder-card, .contact-grid, .hero-content, .hero-stats, .mission-grid');
fadeEls.forEach(el => el.classList.add('fade-in'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.08 });
fadeEls.forEach(el => observer.observe(el));

// ── FOOTER YEAR ──
document.getElementById('year').textContent = new Date().getFullYear();

// ── CONTACT FORM ──
function handleContact(e) {
  e.preventDefault();
  const note = document.getElementById('form-note');
  note.textContent = '✓ Message sent! We\'ll be in touch within 24 hours.';
  e.target.reset();
  setTimeout(() => note.textContent = '', 5000);
}

// ── REGISTRATION MODAL ──
let activeClass = {};

document.querySelectorAll('.register-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeClass = {
      title: btn.dataset.title, date: btn.dataset.date, end: btn.dataset.end,
      displayDate: btn.dataset.displayDate, location: btn.dataset.location, desc: btn.dataset.desc
    };
    document.getElementById('modal-class-title').textContent = activeClass.title;
    document.getElementById('modal-class-date').innerHTML = `<i class="fas fa-calendar-alt"></i> ${activeClass.displayDate}`;
    document.getElementById('reg-form').style.display = 'flex';
    document.getElementById('reg-success').style.display = 'none';
    document.getElementById('reg-form').reset();
    document.getElementById('reg-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  document.getElementById('reg-modal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-done').addEventListener('click', closeModal);
document.getElementById('reg-modal').addEventListener('click', e => { if (e.target === document.getElementById('reg-modal')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── CALENDAR INVITE (.ics) ──
function downloadICS(title, dtStart, dtEnd, description, location) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const uid = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}@aial`;
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AIAL AI for All//EN',
    'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    `UID:${uid}`, `DTSTAMP:${stamp}`, `DTSTART:${dtStart}`, `DTEND:${dtEnd}`,
    `SUMMARY:${title} — AIAL AI for All`,
    `DESCRIPTION:${description}\\nZoom link will be emailed to you before the class.`,
    `LOCATION:${location}`, 'STATUS:CONFIRMED', 'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: `${title.replace(/[^a-z0-9]/gi, '_')}.ics` });
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
}

// ── REGISTRATION FORM SUBMIT ──
document.getElementById('reg-form').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = document.getElementById('reg-submit');
  btn.innerHTML = 'Registering… <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;

  // Download calendar invite immediately
  downloadICS(activeClass.title, activeClass.date, activeClass.end, activeClass.desc, activeClass.location);

  // Show success
  document.getElementById('reg-form').style.display = 'none';
  document.getElementById('reg-success').style.display = 'block';
  btn.innerHTML = 'Confirm Registration <i class="fas fa-check"></i>';
  btn.disabled = false;
});
