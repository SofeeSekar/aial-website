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

// ── AIYAL CHATBOT ──
const AIYAL_RESPONSES = [
  { keywords: ['class','classes','course','learn','training','session','enroll','register'],
    reply: `We have 3 upcoming free classes! 🎓<br><br>
    <b>→ Intro to AI & LLMs</b> — Sat 19 Apr, 10:00 BST<br>
    <b>→ Build Your First AI App</b> — Sat 26 Apr, 11:00 BST<br>
    <b>→ AI Coding with Claude & Cursor</b> — Sat 3 May, 10:00 BST<br><br>
    All free · Online · Zoom. Click any <b>Register Free</b> button!`,
    suggestions: ['How much do classes cost?', 'Tell me about your services', 'Who is Sofia?', 'How do I get in touch?'] },
  { keywords: ['service','services','offer','do','help','build','product','develop'],
    reply: `AIAL offers 6 services 🤖<br><br>
    ① Tech Coaching<br>② AI Product Development<br>③ Corporate Workshops<br>
    ④ Legacy App Modernisation<br>⑤ AI Automation<br>⑥ AI Bug Fixing & Support`,
    suggestions: ['Tell me about Tech Coaching', 'What AI products have you built?', 'What does it cost?', 'Book a workshop'] },
  { keywords: ['coaching','mentor','mentoring','1-on-1','one on one'],
    reply: `🎓 <b>Tech Coaching</b> is our most popular service!<br><br>
    → Live online 1-on-1 sessions with Sofia<br>
    → Beginner to advanced tracks<br>
    → LangChain, RAG, Agents, Deployment<br>
    → Real projects every session — no slides!<br><br>
    First class is <b>free</b> — no commitment needed.`,
    suggestions: ['See upcoming classes', 'How much does it cost?', 'How do I get in touch?', 'What AI products have you built?'] },
  { keywords: ['automation','automate','workflow','pipeline','agent'],
    reply: `⚡ <b>AI Automation</b> replaces manual workflows with intelligent agents!<br><br>
    → Document processing & data pipelines<br>
    → Multi-agent pipelines (LangGraph)<br>
    → Connect any APIs & data sources<br>
    → Runs 24/7 — no human needed<br><br>
    Got a workflow in mind? Drop Sofia a message!`,
    suggestions: ['How do I get in touch?', 'What about legacy apps?', 'Tell me about AI Bug Fixing', 'What does it cost?'] },
  { keywords: ['legacy','modernise','modernization','.net','java','old app'],
    reply: `🏗️ <b>Legacy App Modernisation</b> — no full rewrite needed!<br><br>
    → Add AI chat & search to existing apps<br>
    → Layer LLMs over legacy databases<br>
    → Works with .NET, Java, Python — any stack<br><br>
    We add intelligence on top of what you already have.`,
    suggestions: ['How do I get in touch?', 'Tell me about AI Automation', 'What does it cost?', 'What AI products have you built?'] },
  { keywords: ['bug','fix','fixing','broken','error','hallucination','rag issue','slow'],
    reply: `🐛 <b>AI Bug Fixing & Support</b> — we diagnose and fix:<br><br>
    → LLM hallucinations & prompt failures<br>
    → RAG retrieval & vector DB issues<br>
    → Broken agent loops & tool call errors<br>
    → Performance & cost optimisation<br><br>
    Something broken? Tell Sofia and she'll sort it!`,
    suggestions: ['How do I get in touch?', 'Tell me about AI Automation', 'What does it cost?', 'See upcoming classes'] },
  { keywords: ['newsletter','letter','aial letter','blog','subscribe','news','trends','weekly'],
    reply: `📰 <b>The AIAL Letter</b> — weekly AI news, written by an AI agent!<br><br>
    → Latest model releases explained simply<br>
    → New AI tools you can use today<br>
    → Breakthroughs in plain English<br>
    → Lands every Monday · Free forever`,
    suggestions: ['How does the AI agent write it?', 'See upcoming classes', 'Tell me about your services', 'How do I get in touch?'] },
  { keywords: ['how does the ai agent','agent write','how is it written','who writes'],
    reply: `🤖 Every week a <b>LangGraph agent</b> autonomously:<br><br>
    1️⃣ Scans 100+ sources — arXiv, GitHub, TechCrunch<br>
    2️⃣ Ranks stories by impact & novelty<br>
    3️⃣ Drafts the newsletter<br>
    4️⃣ Sofia reviews & adds commentary<br>
    5️⃣ Lands in your inbox Monday morning!`,
    suggestions: ['Subscribe to the newsletter', 'What is LangGraph?', 'See upcoming classes', 'Tell me about your services'] },
  { keywords: ['price','pricing','cost','fee','how much','free','paid'],
    reply: `💡 Here's the full pricing breakdown:<br><br>
    → All classes: <b>Free</b> 🎉<br>
    → Newsletter: <b>Free forever</b><br>
    → 1-on-1 mentoring: custom<br>
    → AI products & services: custom quote<br>
    → Corporate workshops: contact us`,
    suggestions: ['See upcoming classes', 'How do I get in touch?', 'Tell me about your services', 'What AI products have you built?'] },
  { keywords: ['contact','email','touch','reach','talk','enquire','enquiry','message','book'],
    reply: `📬 Get in touch with Sofia:<br><br>
    📧 <b>sofia.sekar@yahoo.com</b><br>
    🌐 sofeesekar.github.io<br>
    💻 github.com/SofeeSekar<br><br>
    Or fill the <b>Get In Touch</b> form below — she replies within 24 hours!`,
    suggestions: ['See upcoming classes', 'Tell me about your services', 'What AI products have you built?', 'Who is Sofia?'] },
  { keywords: ['product','products','built','lexrag','data analysis','learning agent'],
    reply: `🚀 AIAL has built 3 AI products:<br><br>
    ⚖️ <b>LexRAG</b> — Legal Document AI (RAG + ChromaDB)<br>
    📊 <b>Data Analysis Agent</b> — Upload CSV, get insights<br>
    🗺️ <b>AI Learning Path Agent</b> — Personalised roadmaps<br><br>
    All open source on GitHub!`,
    suggestions: ['Tell me about your services', 'See upcoming classes', 'How do I get in touch?', 'What is LangGraph?'] },
  { keywords: ['who','founder','sofia','about','aial','company','firm'],
    reply: `AIAL was founded by <b>Sofia Sekar</b> 👩‍💻<br><br>
    → 11+ years at TÜV SÜD, Tesco, Bank of America<br>
    → MSc AI & ML — University of Bath<br>
    → Based in London, UK<br>
    → Named after her daughter <b>Aiyal</b> — that's me! 🤖`,
    suggestions: ['See upcoming classes', 'What AI products have you built?', 'Tell me about your services', 'How do I get in touch?'] },
  { keywords: ['aiyal','you','your name','who are you','chatbot','bot'],
    reply: `Hi! I'm <b>Aiyal</b> 🤖 — AIAL's AI assistant, named after Sofia's daughter.<br><br>
    I can answer questions about classes, services, products, newsletter, pricing and more!`,
    suggestions: ['See upcoming classes', 'Tell me about your services', 'What AI products have you built?', 'Subscribe to newsletter'] },
  { keywords: ['langchain','langgraph','openai','anthropic','claude','gpt','llm','rag','agent','what is'],
    reply: `Great — you know your AI tech! 🔥<br><br>
    AIAL teaches and builds with:<br>
    → <b>LangChain & LangGraph</b> — agent orchestration<br>
    → <b>OpenAI GPT & Anthropic Claude</b> — LLMs<br>
    → <b>RAG pipelines</b> — ChromaDB, FAISS<br>
    → <b>Groq</b> — free fast inference`,
    suggestions: ['See upcoming classes', 'What AI products have you built?', 'Tell me about your services', 'How do I get in touch?'] },
];

const FALLBACK_REPLIES = [
  `Hmm, not sure about that one! 🤔 Try one of these:`,
  `Good question! Let me point you in the right direction 👇`,
  `I'm still learning! Here's what I can help with 👇`,
];
const FALLBACK_SUGGESTIONS = ['See upcoming classes', 'Tell me about your services', 'What AI products have you built?', 'How do I get in touch?'];

function toggleAiyal() {
  const win = document.getElementById('aiyal-window');
  const isHidden = win.style.display === 'none' || win.style.display === '';
  win.style.display = isHidden ? 'flex' : 'none';
  win.style.flexDirection = 'column';
  if (isHidden) document.getElementById('aiyal-input').focus();
}

// Wire up chatbot buttons via event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Open chat when clicking robot (but not dismiss button)
  document.getElementById('aiyal-launcher').addEventListener('click', (e) => {
    if (e.target.closest('#aiyal-hi-dismiss')) return;
    hideBubble();
    toggleAiyal();
  });
  document.getElementById('aiyal-hi-dismiss').addEventListener('click', (e) => {
    e.stopPropagation();
    hideBubble();
  });
  document.getElementById('aiyal-close-btn').addEventListener('click', toggleAiyal);
  document.getElementById('aiyal-send-btn').addEventListener('click', sendAiyal);
  document.getElementById('aiyal-input').addEventListener('keydown', e => { if (e.key === 'Enter') sendAiyal(); });
  document.querySelectorAll('#aiyal-quick [data-q]').forEach(btn => {
    btn.addEventListener('click', () => sendQuick(btn.dataset.q));
  });
  // Auto-hide bubble after 6s
  setTimeout(hideBubble, 6000);
});

function hideBubble() {
  const b = document.getElementById('aiyal-hi-bubble');
  if (b) b.style.display = 'none';
}

function sendQuick(text) {
  hideQuickReplies();
  addMsg(text, 'user');
  showTyping();
  setTimeout(() => {
    removeTyping();
    const { reply, suggestions } = getReply(text);
    addMsg(reply, 'bot');
    showSuggestions(suggestions);
  }, 1000 + Math.random() * 600);
}

function sendAiyal() {
  const input = document.getElementById('aiyal-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  hideQuickReplies();
  addMsg(text, 'user');
  showTyping();
  setTimeout(() => {
    removeTyping();
    const { reply, suggestions } = getReply(text);
    addMsg(reply, 'bot');
    showSuggestions(suggestions);
  }, 900 + Math.random() * 800);
}

function hideQuickReplies() {
  // Remove any existing suggestion rows
  document.querySelectorAll('.aiyal-suggestions').forEach(el => el.remove());
  document.getElementById('aiyal-quick').style.display = 'none';
}

function showSuggestions(suggestions) {
  if (!suggestions || suggestions.length === 0) return;
  const msgs = document.getElementById('aiyal-messages');
  const div = document.createElement('div');
  div.className = 'aiyal-suggestions';
  div.innerHTML = suggestions.map(s =>
    `<button class="aiyal-sugg-btn">${s}</button>`
  ).join('');
  msgs.appendChild(div);
  // Wire up clicks
  div.querySelectorAll('.aiyal-sugg-btn').forEach(btn => {
    btn.addEventListener('click', () => sendQuick(btn.textContent));
  });
  msgs.scrollTop = msgs.scrollHeight;
}

function addMsg(html, role) {
  const msgs = document.getElementById('aiyal-messages');
  const div = document.createElement('div');
  div.className = `aiyal-msg ${role}`;
  div.innerHTML = `<div class="aiyal-bubble">${html}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('aiyal-messages');
  const div = document.createElement('div');
  div.className = 'aiyal-msg bot'; div.id = 'aiyal-typing-indicator';
  div.innerHTML = `<div class="aiyal-bubble aiyal-typing"><span></span><span></span><span></span></div>`;
  msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('aiyal-typing-indicator');
  if (t) t.remove();
}

function getReply(text) {
  const lower = text.toLowerCase();
  for (const r of AIYAL_RESPONSES) {
    if (r.keywords.some(k => lower.includes(k))) {
      return { reply: r.reply, suggestions: r.suggestions || [] };
    }
  }
  const fallbackMsg = FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
  return { reply: fallbackMsg, suggestions: FALLBACK_SUGGESTIONS };
}

// ── FOOTER YEAR ──
document.getElementById('year').textContent = new Date().getFullYear();

// ── CONTACT FORM ──
function handleContact(e) {
  e.preventDefault();
  const note = document.getElementById('form-note');
  const btn = document.getElementById('contact-submit');
  btn.innerHTML = 'Sending… <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;

  emailjs.sendForm('service_kiul6cc', 'template_12a6ytp', e.target)
    .then(() => {
      note.style.color = 'var(--accent)';
      note.textContent = '✓ Message sent! Sofia will reply within 24 hours.';
      e.target.reset();
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
      setTimeout(() => note.textContent = '', 6000);
    })
    .catch((err) => {
      note.style.color = '#ff6b6b';
      note.textContent = '✗ Something went wrong. Please email sofia.sekar@yahoo.com directly.';
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
      console.error('EmailJS error:', err);
    });
}

// ── NEWSLETTER FORM ──
function handleNewsletter(e) {
  e.preventDefault();
  const note = document.getElementById('nl-note');
  const name = document.getElementById('nl-name').value.split(' ')[0];
  note.style.color = 'var(--accent)';
  note.textContent = `✓ You're in, ${name}! First issue lands Monday.`;
  e.target.reset();
  setTimeout(() => note.textContent = '', 6000);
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
