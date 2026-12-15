/* ==========================================================================
   Akula Sujan Portfolio - Main Application Logic & Interactivity
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initTypewriter();
  renderHeroStats();
  renderCodingPlatforms();
  renderInternships();
  renderExperience();
  renderProjects('all');
  renderSkills();
  renderCertifications();
  renderEducation();
  initNavigation();
  initThemeToggle();
  initModals();
  initScrollAnimations();
});

/* --------------------------------------------------------------------------
   1. Particle Canvas Ambient Animation (Mobile-Optimized)
   -------------------------------------------------------------------------- */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    const newWidth = window.innerWidth;
    const newHeight = window.innerHeight;
    // Avoid full reset on mobile URL-bar vertical resize jitter
    if (Math.abs(newWidth - width) > 20 || Math.abs(newHeight - height) > 120) {
      width = canvas.width = newWidth;
      height = canvas.height = newHeight;
    }
  });

  const particles = [];
  const isMobile = width < 768;
  const count = isMobile ? 22 : Math.min(Math.floor(width / 20), 65);
  const linkDist = isMobile ? 105 : 130;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? 'rgba(0, 242, 254, ' : 'rgba(139, 92, 246, '
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + '0.6)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < linkDist) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = p.color + (0.15 - dist / (linkDist * 10)) + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* --------------------------------------------------------------------------
   2. Typewriter Effect
   -------------------------------------------------------------------------- */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    "AI Engineer & Full-Stack Developer",
    "600+ Problems Solved across Platforms",
    "GenAI, RAG & AI-Agent Developer",
    "FastAPI, MCP & LangChain Specialist"
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      el.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
    } else {
      el.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === currentPhrase.length) {
      speed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }
  type();
}

/* --------------------------------------------------------------------------
   3. Render Core Data Sections & Coding Platforms
   -------------------------------------------------------------------------- */
function renderHeroStats() {
  const container = document.getElementById('hero-stats-grid');
  if (!container) return;

  container.innerHTML = portfolioData.stats.map(s => `
    <div class="stat-card">
      <div class="stat-number">${s.value}</div>
      <div class="stat-label">${s.label}</div>
      <div class="stat-sub">${s.sub}</div>
    </div>
  `).join('');
}

function renderCodingPlatforms() {
  const container = document.getElementById('coding-platforms-container');
  if (!container) return;

  const cp = portfolioData.codingPlatforms;

  container.innerHTML = `
    <div class="glass-card codolio-summary-card">
      <div class="codolio-header">
        <div class="codolio-profile-info">
          <div class="codolio-avatar">🦉</div>
          <div>
            <h3 class="codolio-name">Sujan Akula <span class="codolio-handle">${cp.handle}</span></h3>
            <p class="codolio-summary-text">${cp.summaryText}</p>
          </div>
        </div>
        <a href="${cp.codolioProfile}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <i data-lucide="external-link" style="width:16px; height:16px;"></i> View Codolio Profile
        </a>
      </div>

      <div class="codolio-stats-grid">
        <div class="codolio-stat-box">
          <div class="codolio-stat-value" style="color:var(--accent-cyan);">${cp.totalSolved}</div>
          <div class="codolio-stat-label">Overall Problems Solved</div>
          <div class="codolio-stat-sub">LeetCode, CodeChef, GeeksforGeeks, HackerRank</div>
        </div>

        <div class="codolio-stat-box">
          <div class="codolio-stat-value" style="color:var(--accent-purple);">${cp.activeDays}</div>
          <div class="codolio-stat-label">Active Coding Days</div>
          <div class="codolio-stat-sub">Continuous Problem Solving &amp; Contests</div>
        </div>
      </div>
    </div>

    <div class="platforms-grid">
      ${cp.platforms.map(p => `
        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="glass-card platform-card">
          <div>
            <div class="platform-card-top">
              <h4 class="platform-card-name">${p.name}</h4>
              <span class="tag-badge">${p.badge}</span>
            </div>
            <p class="platform-card-desc">${p.desc}</p>
          </div>
          <div class="platform-card-cta">
            Explore Track <i data-lucide="arrow-right" style="width:14px; height:14px;"></i>
          </div>
        </a>
      `).join('')}
    </div>
  `;

  if (window.lucide) lucide.createIcons();
}

function renderInternships() {
  const container = document.getElementById('internships-container');
  if (!container) return;

  container.innerHTML = portfolioData.internships.map(item => `
    <div class="glass-card timeline-card">
      <div class="timeline-header">
        <div>
          <div class="timeline-title-row">
            <h3 class="timeline-role">${item.role}</h3>
            ${item.badge ? `<span class="tag-badge timeline-role-badge">${item.badge}</span>` : ''}
          </div>
          <div class="timeline-company-row">
            <span class="timeline-company">${item.company}</span>
            ${item.location ? `<span class="timeline-location">• ${item.location}</span>` : ''}
          </div>
        </div>
        <span class="timeline-period">${item.period}</span>
      </div>
      <ul class="timeline-list">
        ${item.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
      <div class="tags-wrap">
        ${item.tags.map(t => `<span class="tag-badge">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderExperience() {
  const container = document.getElementById('experience-container');
  if (!container) return;

  container.innerHTML = portfolioData.experience.map(item => `
    <div class="glass-card experience-card">
      <div class="experience-card-top">
        <span class="tag-badge experience-type-badge">🌐 ${item.type}</span>
        <span class="experience-period">${item.period}</span>
      </div>
      <h3 class="experience-role">${item.role}</h3>
      <div class="experience-company">${item.company}</div>
      <ul class="timeline-list experience-highlights">
        ${item.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

const PROJECT_CATEGORY_LABELS = {
  genai: 'GenAI & RAG',
  security: 'AI & Security',
  fullstack: 'Full-Stack'
};

function renderProjects(filter = 'all') {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  const filtered = filter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === filter);

  container.innerHTML = filtered.map(p => `
    <div class="glass-card project-card project-card--${p.category}">
      <div>
        <div class="project-meta-row">
          <span class="project-cat-pill project-cat-pill--${p.category}">${PROJECT_CATEGORY_LABELS[p.category] || 'Project'}</span>
          ${p.featured ? `<span class="tag-badge project-featured-badge">★ Featured</span>` : ''}
        </div>
        <h3 class="project-title">${p.title}</h3>
        <div class="project-subtitle">${p.subtitle}</div>
        <div class="project-desc">${p.description}</div>
        <div class="project-metrics">⚡ ${p.metrics}</div>
      </div>

      <div>
        <div class="tags-wrap" style="margin-bottom:12px;">
          ${p.tech.map(t => `<span class="tag-badge" style="font-size:0.72rem; padding:2px 6px;">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <a href="${p.githubUrl || 'https://github.com/Sujan833'}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <i data-lucide="github" style="width:14px; height:14px;"></i> GitHub Repo
          </a>
          ${p.liveUrl ? `
            <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              <i data-lucide="${p.liveIcon || 'external-link'}" style="width:14px; height:14px;"></i> ${p.liveLabel || 'Live Demo'}
            </a>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
}

const SKILL_DOMAIN_LABELS = {
  languages: 'Language',
  ai: 'GenAI & LLMs',
  web: 'Web & APIs',
  security: 'Security',
  cs: 'Core CS'
};

function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = portfolioData.skills.map(s => `
    <div class="glass-card skill-card">
      <div class="skill-info">
        <div>
          <span class="skill-domain">${SKILL_DOMAIN_LABELS[s.category] || 'Skill'}</span>
          <div class="skill-name">${s.name}</div>
        </div>
        <span class="skill-perc">${s.level}%</span>
      </div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" data-level="${s.level}"></div>
      </div>
    </div>
  `).join('');
}

function renderCertifications() {
  const container = document.getElementById('certifications-grid');
  if (!container) return;

  container.innerHTML = portfolioData.certifications.map(c => `
    <div class="glass-card cert-card">
      <div>
        <div class="cert-header">
          <h3 class="cert-title">${c.title}</h3>
          <span class="tag-badge cert-badge">${c.badge}</span>
        </div>
        <div class="cert-issuer">Issuer: ${c.issuer}</div>
      </div>
      <div class="cert-footer">
        <i data-lucide="check-circle" style="width:14px; height:14px;"></i> Verified Certificate
      </div>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
}

function renderEducation() {
  const container = document.getElementById('education-container');
  if (!container) return;

  container.innerHTML = portfolioData.education.map(e => `
    <div class="glass-card edu-card">
      <div class="edu-header">
        <div class="edu-left">
          <div class="edu-emblem" aria-hidden="true">🎓</div>
          <div>
            <h3 class="edu-institution">${e.institution}</h3>
            <div class="edu-degree">${e.degree}</div>
            ${e.location ? `<div class="edu-location">📍 ${e.location}</div>` : ''}
          </div>
        </div>
        <div class="edu-meta">
          <span class="tag-badge edu-score-badge">${e.score}</span>
          <div class="edu-period">${e.period}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   4. Filter Tabs Logic
   -------------------------------------------------------------------------- */
window.filterProjects = function(category, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProjects(category);
};

/* --------------------------------------------------------------------------
   5. Interactive Simulators Modal Logic
   -------------------------------------------------------------------------- */
window.openSimulator = function(type, projectId) {
  const modal = document.getElementById('interactive-modal');
  const body = document.getElementById('modal-body-content');
  if (!modal || !body) return;

  const project = portfolioData.projects.find(p => p.id === projectId);

  body.innerHTML = `
    <div class="modal-header-bar">
      <div>
        <h2 class="modal-title">${project ? project.title : 'Project Details'}</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-top:4px;">${project ? project.subtitle : ''}</p>
      </div>
    </div>
    <div style="background:var(--bg-surface); padding:18px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
      <h4 style="color:var(--accent-cyan); margin-bottom:10px;">Key Technical Innovations:</h4>
      <ul class="timeline-list">
        ${project ? project.highlights.map(h => `<li>${h}</li>`).join('') : ''}
      </ul>
    </div>
  `;

  if (window.lucide) lucide.createIcons();
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

/* --------------------------------------------------------------------------
   6. PDF Resume Viewer & Download Modal (Desktop + Mobile Adaptive)
   -------------------------------------------------------------------------- */
window.openResumeModal = function() {
  const modal = document.getElementById('interactive-modal');
  const body = document.getElementById('modal-body-content');
  if (!modal || !body) return;

  const isMobileDevice = window.innerWidth <= 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isHttpsHosted = window.location.protocol === 'https:';
  const absolutePdfUrl = new URL('Akula_Sujan_Resume.pdf?v=20261215', window.location.href).href;
  const viewerSrc = (isMobileDevice && isHttpsHosted)
    ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(absolutePdfUrl)}`
    : 'Akula_Sujan_Resume.pdf?v=20261215';

  body.innerHTML = `
    <div class="modal-header-bar">
      <h2 class="modal-title">📄 Akula Sujan - Resume (PDF)</h2>
      <div class="modal-actions-row">
        <a href="Akula_Sujan_Resume.pdf?v=20261215" target="_blank" download="Akula_Sujan_Resume.pdf" class="btn btn-primary">
          <i data-lucide="download" style="width:15px; height:15px;"></i> Download PDF
        </a>
        <a href="Akula_Sujan_Resume.pdf?v=20261215" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          <i data-lucide="external-link" style="width:15px; height:15px;"></i> Open Full Screen
        </a>
      </div>
    </div>

    ${isMobileDevice ? `
      <div class="mobile-resume-helper">
        <p>${isHttpsHosted
          ? 'Viewing mobile PDF preview below. Tap Open Full Screen or Download PDF anytime for native pinch-to-zoom.'
          : 'Mobile browsers display PDF files cleanly in full screen or when downloaded. Tap either button above to view or save.'}</p>
      </div>
    ` : ''}

    ${(!isMobileDevice || isHttpsHosted) ? `
      <div class="resume-frame-wrap">
        <iframe src="${viewerSrc}" title="Akula Sujan Resume PDF"></iframe>
      </div>
    ` : ''}
  `;

  if (window.lucide) lucide.createIcons();
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

function closeModal() {
  const modal = document.getElementById('interactive-modal');
  const body = document.getElementById('modal-body-content');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
  if (body) {
    body.innerHTML = '';
  }
}

function initModals() {
  const modal = document.getElementById('interactive-modal');
  const closeBtn = document.getElementById('modal-close');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      window.closeMobileMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   7. Navigation, Scroll-Spy, Theme & Utilities
   -------------------------------------------------------------------------- */
window.closeMobileMenu = function() {
  const navLinks = document.getElementById('nav-links-drawer');
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  if (navLinks && navLinks.classList.contains('mobile-open')) {
    navLinks.classList.remove('mobile-open');
    if (mobileBtn) {
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileBtn.innerHTML = '<i data-lucide="menu" style="width:19px; height:19px;"></i>';
      if (window.lucide) lucide.createIcons();
    }
  }
};

function initNavigation() {
  const nav = document.querySelector('header.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, { passive: true });

  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links-drawer');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('mobile-open');
      mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileBtn.innerHTML = isOpen
        ? '<i data-lucide="x" style="width:19px; height:19px;"></i>'
        : '<i data-lucide="menu" style="width:19px; height:19px;"></i>';
      if (window.lucide) lucide.createIcons();
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        window.closeMobileMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target)) {
        window.closeMobileMenu();
      }
    });
  }

  // Active link scroll-spy
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window && sections.length && navAnchors.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });

    sections.forEach(sec => spy.observe(sec));
  }
}

function updateThemeUI(btn, isLight) {
  btn.innerHTML = isLight
    ? '<i data-lucide="sun" style="width:17px; height:17px;"></i>'
    : '<i data-lucide="moon" style="width:17px; height:17px;"></i>';
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', isLight ? '#f8fafc' : '#060913');
  }
  if (window.lucide) lucide.createIcons();
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  const currentTheme = localStorage.getItem('sujan_theme') || 'dark';
  const initialLight = currentTheme === 'light';
  if (initialLight) {
    document.body.classList.add('light-theme');
  }
  updateThemeUI(btn, initialLight);

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('sujan_theme', isLight ? 'light' : 'dark');
    updateThemeUI(btn, isLight);
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('progress-bar-fill')) {
          const level = entry.target.getAttribute('data-level');
          entry.target.style.width = level + '%';
        }
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.progress-bar-fill').forEach(el => observer.observe(el));
}

window.copyToClipboard = function(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`Copied ${label} to clipboard!`);
  }).catch(() => {
    showToast(`Copied ${text}`);
  });
};

function showToast(msg) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i data-lucide="check-circle" style="color:var(--accent-green); flex-shrink:0;"></i> <span>${msg}</span>`;
  container.appendChild(toast);

  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
