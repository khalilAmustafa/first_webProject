/* ============================================================
   APE — Accessible Parent Education  |  script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  highlightActiveNav();
  initHamburger();
  initAccessibility();
  initJourney();
  initResources();
  initModal();
  initChecklist();
  initFAQ();
  initContactForm();
});

/* ── Active nav link ── */
function highlightActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-links a, .navbar-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── Hamburger / mobile nav ── */
function initHamburger() {
  const btn  = document.getElementById('nav-hamburger');
  const menu = document.getElementById('nav-mobile');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ── Accessibility toolbar ── */
function initAccessibility() {
  applyPrefs(loadPrefs());

  bind('a11y-font-up', () => {
    const p = loadPrefs();
    p.fontSize = Math.min((p.fontSize || 0) + 1, 2);
    savePrefs(p); applyPrefs(p);
  });
  bind('a11y-font-down', () => {
    const p = loadPrefs();
    p.fontSize = Math.max((p.fontSize || 0) - 1, 0);
    savePrefs(p); applyPrefs(p);
  });
  bind('a11y-contrast', () => {
    const p = loadPrefs();
    p.contrast = !p.contrast;
    savePrefs(p); applyPrefs(p);
  });
  bind('a11y-motion', () => {
    const p = loadPrefs();
    p.motion = !p.motion;
    savePrefs(p); applyPrefs(p);
  });
  bind('a11y-reset', () => {
    localStorage.removeItem('ape-a11y');
    applyPrefs({});
  });
}

function bind(id, fn) {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', fn);
}
function loadPrefs()    { return JSON.parse(localStorage.getItem('ape-a11y') || '{}'); }
function savePrefs(p)   { localStorage.setItem('ape-a11y', JSON.stringify(p)); }
function applyPrefs(p)  {
  document.body.classList.remove('font-lg', 'font-xl', 'high-contrast', 'reduce-motion');
  if (p.fontSize === 1) document.body.classList.add('font-lg');
  if (p.fontSize === 2) document.body.classList.add('font-xl');
  if (p.contrast)       document.body.classList.add('high-contrast');
  if (p.motion)         document.body.classList.add('reduce-motion');
}

/* ── Guided Journey data & logic ── */
const JOURNEY_STEPS = [
  {
    id: 'understand',
    title: 'Understand Autism',
    desc: 'Learn what autism is, how it presents differently in each child, and the basics of neurodevelopment.',
    time: '5 min read'
  },
  {
    id: 'routines',
    title: 'Support Daily Routines',
    desc: 'Practical strategies for predictable, calm daily routines that support autistic children.',
    time: '6 min read'
  },
  {
    id: 'communicate',
    title: 'Communicate Effectively',
    desc: 'Evidence-informed approaches to support communication, including AAC and visual supports.',
    time: '7 min read'
  },
  {
    id: 'school',
    title: 'Prepare for School',
    desc: 'Understand support plans and how to advocate effectively for your child\'s educational needs.',
    time: '8 min read'
  },
  {
    id: 'professionals',
    title: 'Find Professional Help',
    desc: 'Guidance on finding qualified professionals and navigating the referral process.',
    time: '5 min read'
  }
];

function initJourney() {
  const grid  = document.getElementById('journey-grid');
  const fill  = document.getElementById('journey-progress-fill');
  const count = document.getElementById('journey-progress-count');
  if (!grid) return;

  const done = loadJourney();
  renderJourney(grid, done);
  updateProgress(done, fill, count);

  grid.addEventListener('click', e => {
    const btn = e.target.closest('.mark-read-btn');
    if (!btn) return;
    const id   = btn.dataset.step;
    const list = loadJourney();
    const idx  = list.indexOf(id);
    if (idx === -1) list.push(id); else list.splice(idx, 1);
    saveJourney(list);
    renderJourney(grid, list);
    updateProgress(list, fill, count);
  });
}

function loadJourney()    { return JSON.parse(localStorage.getItem('ape-journey') || '[]'); }
function saveJourney(arr) { localStorage.setItem('ape-journey', JSON.stringify(arr)); }

function renderJourney(grid, done) {
  grid.innerHTML = JOURNEY_STEPS.map((s, i) => {
    const completed = done.includes(s.id);
    return `
    <div class="journey-card${completed ? ' completed' : ''}">
      <div class="journey-num" aria-hidden="true">${completed ? '✓' : i + 1}</div>
      <div class="journey-step-title">${s.title}</div>
      <p class="journey-step-desc">${s.desc}</p>
      <div class="journey-read-time">${s.time}</div>
      <button class="mark-read-btn" data-step="${s.id}"
              aria-label="${completed ? 'Unmark' : 'Mark'} "${s.title}" as read">
        ${completed ? 'Completed ✓' : 'Mark as read'}
      </button>
    </div>`;
  }).join('');
}

function updateProgress(done, fill, count) {
  const total = JOURNEY_STEPS.length;
  const n     = done.length;
  const pct   = Math.round((n / total) * 100);
  if (fill)  fill.style.width = pct + '%';
  if (count) count.textContent = `${n} / ${total} steps completed`;
}

/* ── Resource data ── */
const RESOURCES = [
  {
    id: 'r1',
    title: 'What is Autism Spectrum Disorder?',
    category: 'New Parents',
    summary: 'A clear, parent-friendly introduction to ASD, how it is defined, and what the "spectrum" means.',
    readTime: '4 min read',
    tags: ['basics', 'ASD', 'spectrum'],
    content: `<p>Autism Spectrum Disorder (ASD) is a neurodevelopmental condition that affects how a person communicates, interacts socially, and processes sensory information. The term "spectrum" reflects the wide variety of ways ASD presents — no two autistic people are alike.</p>
<p>ASD is typically identified in early childhood, though some individuals are not diagnosed until later in life. Common differences include social communication styles, strong preferences for routine, sensory sensitivities, and focused interests.</p>
<p>Autism is not caused by parenting. It is not a disease to be cured. Many autistic people describe autism as a different way of experiencing the world, not a deficit.</p>
<p><strong>If you have concerns about your child's development, speak with your paediatrician or a qualified developmental specialist.</strong></p>`
  },
  {
    id: 'r2',
    title: 'Developmental Observations in Young Children',
    category: 'New Parents',
    summary: 'A guide to developmental differences that parents may notice in toddlers and young children.',
    readTime: '5 min read',
    tags: ['development', 'toddlers', 'observation'],
    content: `<p>Early observation of developmental differences can help families access appropriate support sooner. The following are differences some parents notice — <strong>this is not a diagnostic checklist</strong>. Only a qualified professional can assess your child.</p>
<ul>
<li>Limited or inconsistent eye contact</li>
<li>Delayed or absent speech by expected developmental milestones</li>
<li>Limited response to their name being called</li>
<li>Reduced interest in shared play or imaginative play</li>
<li>Repetitive movements such as hand-flapping or rocking</li>
<li>Strong preference for sameness and difficulty with transitions</li>
<li>Unusual reactions to sensory experiences (sounds, textures, lights)</li>
</ul>
<p>If you notice any of these, consult your child's doctor for a formal developmental assessment. Early support — regardless of a diagnosis — can make a meaningful difference.</p>`
  },
  {
    id: 'r3',
    title: 'Building Predictable Daily Routines',
    category: 'Daily Routines',
    summary: 'How structured routines support autistic children and practical steps to build them.',
    readTime: '6 min read',
    tags: ['routine', 'structure', 'transitions'],
    content: `<p>Many autistic children benefit greatly from predictable routines. Knowing what to expect reduces anxiety, supports self-regulation, and can make transitions much easier.</p>
<p><strong>Tips for building effective routines:</strong></p>
<ul>
<li>Use visual schedules — pictures or icons that show the sequence of activities</li>
<li>Give advance notice before transitions ("In 5 minutes, we will go to the car")</li>
<li>Keep morning and bedtime routines consistent</li>
<li>Build in preferred activities as motivating anchors</li>
<li>When change is unavoidable, explain it in advance using simple language or pictures</li>
</ul>
<p>Small, consistent steps — not perfection — are the goal. Even partial routines can provide meaningful structure.</p>`
  },
  {
    id: 'r4',
    title: 'Communication Strategies for Parents',
    category: 'Communication',
    summary: 'Practical, evidence-informed communication approaches for parents of autistic children.',
    readTime: '7 min read',
    tags: ['communication', 'AAC', 'speech', 'visual supports'],
    content: `<p>Communication looks different for every autistic child. Some children are highly verbal; others use minimal speech or none at all. All forms of communication are valid.</p>
<p><strong>Helpful strategies for parents:</strong></p>
<ul>
<li>Use clear, simple language. Avoid long or complex instructions.</li>
<li>Allow extra processing time. Autistic children may need more time to respond.</li>
<li>Use visuals — picture cards, written words, or AAC (Augmentative and Alternative Communication) devices.</li>
<li>Follow the child's lead. If they are interested in trains, talk about trains.</li>
<li>Avoid pressuring eye contact — it can be uncomfortable for many autistic people.</li>
<li>Celebrate all communication: words, pointing, pictures, gestures.</li>
</ul>
<p>Consult a Speech-Language Pathologist (SLP) for personalised communication strategies for your child.</p>`
  },
  {
    id: 'r5',
    title: 'Understanding Sensory Differences',
    category: 'Sensory Support',
    summary: 'What sensory processing differences mean for autistic children and how to create a supportive environment.',
    readTime: '5 min read',
    tags: ['sensory', 'environment', 'regulation', 'OT'],
    content: `<p>Many autistic individuals experience sensory information differently. A child may be over-sensitive (hypersensitive) or under-sensitive (hyposensitive) to sounds, lights, textures, tastes, or movement.</p>
<p><strong>Signs of sensory differences may include:</strong></p>
<ul>
<li>Covering ears in response to everyday sounds</li>
<li>Avoiding certain textures of food or clothing</li>
<li>Seeking out movement, spinning, or deep pressure</li>
<li>Reacting strongly to bright lights or crowded spaces</li>
</ul>
<p><strong>Practical support ideas:</strong></p>
<ul>
<li>Reduce unnecessary noise and visual clutter in the home environment</li>
<li>Provide sensory tools: noise-cancelling headphones, weighted blankets, fidget items</li>
<li>Identify the child's sensory triggers and preferences</li>
<li>Work with an Occupational Therapist (OT) for personalised sensory strategies</li>
</ul>`
  },
  {
    id: 'r6',
    title: 'Preparing for School: A Parent Guide',
    category: 'School Support',
    summary: 'How to navigate school entry, support plans, and communication with educators.',
    readTime: '8 min read',
    tags: ['school', 'IEP', 'advocacy', 'education'],
    content: `<p>Starting school can be a significant transition for autistic children and their families. Preparation, communication, and knowing your rights as a parent are all key.</p>
<p><strong>Before school starts:</strong></p>
<ul>
<li>Visit the school environment together to reduce anxiety</li>
<li>Meet with the class teacher and support staff before the first day</li>
<li>Share a one-page profile: what your child enjoys, what helps them, what to avoid</li>
<li>Discuss any Individual Education Plan (IEP) or support plan requirements</li>
</ul>
<p><strong>Ongoing communication:</strong></p>
<ul>
<li>Keep a communication notebook or regular email check-in with the school</li>
<li>Attend all review meetings and ask questions</li>
<li>Advocate clearly and calmly for your child's needs</li>
</ul>
<p>You are your child's most important advocate. Schools benefit from parents who communicate clearly and consistently.</p>`
  },
  {
    id: 'r7',
    title: 'Finding Qualified Professional Support',
    category: 'Professional Support',
    summary: 'A guide to understanding therapy types, professional roles, and how to access qualified support.',
    readTime: '5 min read',
    tags: ['therapy', 'professionals', 'referrals', 'SLP', 'OT'],
    content: `<p>Navigating professional support for an autistic child can feel overwhelming. Understanding the different professional roles can help.</p>
<p><strong>Common professionals who support autistic children:</strong></p>
<ul>
<li><strong>Paediatrician / Developmental Paediatrician</strong> — for diagnosis, medical review, and referrals</li>
<li><strong>Speech-Language Pathologist (SLP)</strong> — for communication support, including AAC</li>
<li><strong>Occupational Therapist (OT)</strong> — for sensory processing, fine motor skills, and daily living</li>
<li><strong>Psychologist</strong> — for assessment, behaviour support, and mental health</li>
<li><strong>Special Education Teacher</strong> — for learning and classroom support</li>
</ul>
<p><strong>How to find qualified professionals:</strong></p>
<ul>
<li>Ask your child's paediatrician for a referral</li>
<li>Contact national autism organisations in your country for directories</li>
<li>Verify professional registration and qualifications before starting any service</li>
</ul>
<p><em>This portal does not provide referrals to specific professionals. Always seek formally qualified practitioners.</em></p>`
  },
  {
    id: 'r8',
    title: 'Looking After Yourself as a Caregiver',
    category: 'New Parents',
    summary: 'Why caregiver wellbeing matters and practical approaches to sustaining your energy and resilience.',
    readTime: '4 min read',
    tags: ['wellbeing', 'self-care', 'caregiver', 'resilience'],
    content: `<p>Caring for an autistic child is rewarding and demanding. Your wellbeing matters — not just for you, but for your family.</p>
<p><strong>Practical approaches:</strong></p>
<ul>
<li>Connect with other parents through local or online support groups</li>
<li>Ask for help when you need it — from family, professionals, or community services</li>
<li>Take breaks when possible, even brief ones</li>
<li>Learn about your child's needs, but also recognise what is outside your control</li>
<li>Seek professional support for yourself if you are experiencing significant stress, anxiety, or burnout</li>
</ul>
<p>Caring for yourself is not selfish. It is necessary. Sustainable support for your child depends on your own wellbeing.</p>`
  }
];

const CATEGORIES = ['All', 'New Parents', 'Communication', 'Daily Routines', 'Sensory Support', 'School Support', 'Professional Support'];

let activeFilter = 'All';
let searchQuery  = '';

function initResources() {
  const grid  = document.getElementById('resource-grid');
  if (!grid) return;

  const searchEl   = document.getElementById('resource-search');
  const filtersEl  = document.getElementById('resource-filters');

  if (filtersEl) {
    filtersEl.innerHTML = CATEGORIES.map(c =>
      `<button class="filter-btn${c === 'All' ? ' active' : ''}" data-cat="${c}">${c}</button>`
    ).join('');

    filtersEl.addEventListener('click', e => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeFilter = btn.dataset.cat;
      filtersEl.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderResources(grid);
    });
  }

  if (searchEl) {
    searchEl.addEventListener('input', e => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderResources(grid);
    });
  }

  renderResources(grid);
}

function renderResources(grid) {
  const q = searchQuery;
  const filtered = RESOURCES.filter(r => {
    const catMatch    = activeFilter === 'All' || r.category === activeFilter;
    const searchMatch = !q ||
      r.title.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q) ||
      r.tags.some(t => t.toLowerCase().includes(q));
    return catMatch && searchMatch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <div class="empty-state-text">No resources found</div>
        <div class="empty-state-sub">Try a different search term or filter.</div>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(r => `
    <div class="resource-card" data-id="${r.id}" tabindex="0" role="button"
         aria-label="Open resource: ${r.title}">
      <span class="resource-cat-badge">${r.category}</span>
      <div class="resource-card-title">${r.title}</div>
      <p class="resource-card-summary">${r.summary}</p>
      <div class="resource-meta">
        <span class="resource-read-time">${r.readTime}</span>
        <span class="btn btn-sm btn-outline">Read more</span>
      </div>
      <div class="resource-tags">
        ${r.tags.map(t => `<span class="resource-tag">${t}</span>`).join('')}
      </div>
    </div>`).join('');
}

/* ── Modal ── */
function initModal() {
  const overlay = document.getElementById('resource-modal');
  if (!overlay) return;

  document.addEventListener('click', e => {
    const card = e.target.closest('.resource-card');
    if (card) openModal(card.dataset.id);
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    const card = document.activeElement?.closest?.('.resource-card');
    if (card && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault(); openModal(card.dataset.id);
    }
    if (e.key === 'Escape') closeModal();
  });

  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
}

function openModal(id) {
  const r = RESOURCES.find(x => x.id === id);
  if (!r) return;
  document.getElementById('modal-cat-label').textContent  = r.category;
  document.getElementById('modal-title').textContent      = r.title;
  document.getElementById('modal-body').innerHTML         = r.content;
  document.getElementById('resource-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('resource-modal')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Checklist with localStorage ── */
function initChecklist() {
  document.querySelectorAll('.checklist[id]').forEach(list => {
    const key   = 'ape-check-' + list.id;
    const saved = JSON.parse(localStorage.getItem(key) || '{}');

    list.querySelectorAll('input[type="checkbox"]').forEach((cb, i) => {
      if (saved[i]) {
        cb.checked = true;
        cb.closest('li').classList.add('checked');
      }
      cb.addEventListener('change', () => {
        const state = JSON.parse(localStorage.getItem(key) || '{}');
        state[i] = cb.checked;
        localStorage.setItem(key, JSON.stringify(state));
        cb.closest('li').classList.toggle('checked', cb.checked);
      });
    });
  });
}

/* ── FAQ accordion ── */
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ── Contact form ── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = document.getElementById('form-success');
    if (msg) msg.classList.add('visible');
    form.reset();
    form.querySelector('button[type="submit"]').disabled = true;
  });
}
