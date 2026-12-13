(function () {
  const SKILLS = [
    { name: 'Core Java 8+', cat: 'backend', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4C6A73" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/></svg>' },
    { name: 'Python', cat: 'backend', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3776AB" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c-3 0-4 1.3-4 3v2h4v1H6c-2 0-3 1.4-3 4s1 4 3 4h2v-2.5c0-1.5 1.2-2.5 3-2.5h4c1.5 0 2.5-1 2.5-2.5V5c0-1.7-1.2-3-5.5-3Z"/><path d="M12 22c3 0 4-1.3 4-3v-2h-4v-1h6c2 0 3-1.4 3-4s-1-4-3-4h-2v2.5c0 1.5-1.2 2.5-3 2.5H9c-1.5 0-2.5 1-2.5 2.5V19c0 1.7 1.2 3 5.5 3Z" stroke="#6B7F4E"/></svg>' },
    { name: 'Spring Boot', cat: 'backend', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6DB33F" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7"/><path d="M12 7v5"/><path d="M8.5 9.5a5 5 0 1 0 7 0"/></svg>' },
    { name: 'MySQL & JDBC', cat: 'backend', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00758F" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>' },
    { name: 'HTML5 & CSS3', cat: 'backend', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E34F26" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m4 3 1.6 15.5L12 21l6.4-2.5L20 3H4Z"/><path d="M8.5 8h7l-.4 4H9l.3 3 2.7.9 2.7-.9.2-1.5"/></svg>' },
    { name: 'Git & GitHub', cat: 'tools', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F3D2E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M6 8.5v7M18 8.5c0 4-6 3-12 7"/></svg>' },
    { name: 'ITIL & Support', cat: 'support', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B7F4E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><path d="M4 13v4a2 2 0 0 0 2 2h1v-6H4Zm16 0v4a2 2 0 0 1-2 2h-1v-6h3Z"/><path d="M12 19v2h3"/></svg>' },
    { name: 'LangChain AI', cat: 'tools', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F3D2E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/></svg>' },
    { name: 'IntelliJ & VS', cat: 'tools', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4C6A73" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m8 10-2.5 2L8 14M13 14l2.5-2L13 10M11 9l-1 6"/></svg>' }
  ];

  const PROJECTS = [
    {
      id: 'commutematch',
      title: 'CommuteMatch Project',
      category: 'ai',
      badge: 'In Development',
      stack: 'Java Full-Stack • Python • LangChain',
      previewTitle: 'CommuteMatch Routing',
      previewLine: 'Java API + Python Agent',
      summary: 'Shared-mobility routing system backend using Java web APIs paired with a Python automation agent to link co-travelers.',
      bullets: [
        'Designing a shared-mobility routing system backend using Java web APIs.',
        'Embedding a smart automation agent using Python and LangChain to link co-travelers via destination paths.'
      ],
      githubUrl: 'https://github.com/mohd2317'
    },
    {
      id: 'irctc',
      title: 'IRCTC Ticket Booking System',
      category: 'backend',
      badge: 'Backend & Security',
      stack: 'Java • JSON • BCrypt',
      previewTitle: 'Ticket Reservation API',
      previewLine: 'BCrypt Auth + JSON Store',
      summary: 'Layered backend logic for authorization registries, route queries, multi-stage reservations, and BCrypt password security.',
      bullets: [
        'Formulated layered system backend logic facilitating authorization registries, route queries, multi-stage reservations tracking, and record cancellation parameters.',
        'Integrated industry-standard BCrypt algorithm for high-security password cryptographic hashing alongside structured local storage configurations via JSON maps.'
      ],
      githubUrl: 'https://github.com/mohd2317'
    },
    {
      id: 'ems',
      title: 'Employee Management System',
      category: 'backend',
      badge: 'JDBC & MySQL',
      stack: 'Java 8 • JDBC • MySQL',
      previewTitle: 'CRUD Operations Console',
      previewLine: 'OOP + JDBC Transactions',
      summary: 'Object-oriented console application with full CRUD logic, structured Java exception handlers, and MySQL persistence.',
      bullets: [
        'Architected a robust console application utilizing Object-Oriented Programming (OOP) paradigms, full CRUD logic patterns, and structured Java Exception Handlers.',
        'Built safe database transaction maps using JDBC drivers, validating secure persistent connections, statement workflows, and relational data operations.'
      ],
      githubUrl: 'https://github.com/mohd2317'
    }
  ];

  let activeSkillTab = 'all';
  let activeFilter = 'all';

  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label + ' copied: ' + text)).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(label + ' copied: ' + text);
    } catch (err) {
      showToast('Copy manually: ' + text);
    }
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;
    const list = activeSkillTab === 'all' ? SKILLS : SKILLS.filter((s) => s.cat === activeSkillTab);
    grid.innerHTML = list.map((s) => `
      <div class="skill-tile">
        <div class="skill-tile-icon">${s.icon}</div>
        <span>${s.name}</span>
      </div>
    `).join('');
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    const list = activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);
    grid.innerHTML = list.map((p) => `
      <article class="project-card">
        <div class="project-preview">
          <div class="project-window">
            <div class="win-top">
              <div class="dots"><span class="dot dot-r"></span><span class="dot dot-y"></span><span class="dot dot-g"></span></div>
              <span class="win-badge">${p.badge}</span>
            </div>
            <p class="win-title">${p.previewTitle}</p>
            <p class="win-sub">${p.previewLine}</p>
          </div>
        </div>
        <div class="project-body">
          <div>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-desc">${p.summary}</p>
          </div>
          <div class="project-foot">
            <span class="project-stack">${p.stack}</span>
            <button type="button" data-project-id="${p.id}" class="details-link open-project-btn">Details &rarr;</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function openProjectModal(projectId) {
    const p = PROJECTS.find((item) => item.id === projectId);
    if (!p) return;
    document.getElementById('modal-badge').textContent = p.badge;
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-stack').textContent = p.stack;
    document.getElementById('modal-github-link').href = p.githubUrl;
    document.getElementById('modal-bullets').innerHTML = p.bullets.map((b) => `<li>${b}</li>`).join('');
    document.getElementById('project-modal').classList.add('open');
  }

  function closeProjectModal() {
    document.getElementById('project-modal').classList.remove('open');
  }

  window.addEventListener('DOMContentLoaded', () => {
    renderSkills();

    document.getElementById('remove-dp-btn')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const dpWrap = document.getElementById('nav-dp-wrap');
      if (dpWrap) dpWrap.style.display = 'none';
      showToast('Profile photo removed');
    });

    renderProjects();

    const galleryTrack = document.getElementById('gallery-grid');
    const galleryInput = document.getElementById('gallery-file-input');

    document.getElementById('gallery-prev-btn')?.addEventListener('click', () => {
      galleryTrack?.scrollBy({ left: -350, behavior: 'smooth' });
    });
    document.getElementById('gallery-next-btn')?.addEventListener('click', () => {
      galleryTrack?.scrollBy({ left: 350, behavior: 'smooth' });
    });

    galleryTrack?.addEventListener('click', (e) => {
      const rmBtn = e.target.closest('.gallery-remove-btn');
      if (rmBtn) {
        rmBtn.closest('.gallery-card')?.remove();
        if (galleryTrack && !galleryTrack.querySelector('.gallery-card')) {
          const note = document.getElementById('memories-empty-note');
          if (note) note.style.display = 'flex';
        }
        showToast('Photo removed');
      }
    });

    document.getElementById('add-gallery-photo-btn')?.addEventListener('click', () => {
      galleryInput?.click();
    });

    galleryInput?.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length || !galleryTrack) return;
      const note = document.getElementById('memories-empty-note');
      if (note) note.style.display = 'none';
      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const card = document.createElement('article');
          card.className = 'gallery-card';
          const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
          card.innerHTML = `
            <span class="tape-strip"></span>
            <button type="button" class="gallery-remove-btn" aria-label="Remove photo" title="Remove">&times;</button>
            <div class="gallery-slot has-photo">
              <img src="${ev.target.result}" alt="${cleanTitle}" />
            </div>
            <div class="gallery-meta">
              <span class="gallery-tag">Memory</span>
              <span class="gallery-action">${cleanTitle.slice(0, 26)}</span>
            </div>
          `;
          galleryTrack.prepend(card);
        };
        reader.readAsDataURL(file);
      });
      galleryInput.value = '';
      showToast(files.length + ' photo(s) added');
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('mobile-menu')?.classList.toggle('open');
    });
    document.getElementById('copy-email-hero')?.addEventListener('click', () => {
      copyText('mohdbilal002345@gmail.com', 'Email');
    });
    document.getElementById('copy-phone-btn')?.addEventListener('click', () => {
      copyText('+91 7618106617', 'Phone');
    });

    document.querySelectorAll('.skill-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSkillTab = btn.dataset.skillTab;
        document.querySelectorAll('.skill-tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderSkills();
      });
    });

    document.querySelectorAll('.project-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('.project-filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects();
      });
    });

    document.getElementById('projects-grid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.open-project-btn');
      if (btn) openProjectModal(btn.dataset.projectId);
    });
    document.getElementById('close-modal-btn')?.addEventListener('click', closeProjectModal);
    document.getElementById('modal-close-secondary')?.addEventListener('click', closeProjectModal);
    document.getElementById('project-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'project-modal') closeProjectModal();
    });

    const contactModal = document.getElementById('contact-modal');
    document.getElementById('open-contact-modal-btn')?.addEventListener('click', () => contactModal.classList.add('open'));
    document.getElementById('close-contact-modal-btn')?.addEventListener('click', () => contactModal.classList.remove('open'));
    contactModal?.addEventListener('click', (e) => {
      if (e.target.id === 'contact-modal') contactModal.classList.remove('open');
    });

    document.getElementById('contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const msg = document.getElementById('sender-message').value.trim();
      const status = document.getElementById('form-status');
      if (!name || !email || !msg) {
        status.textContent = 'Please fill in all fields.';
        return;
      }
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      window.open(`mailto:mohdbilal002345@gmail.com?subject=${subject}&body=${body}`, '_blank');
      status.textContent = 'Email draft prepared!';
      showToast('Email draft prepared for mohdbilal002345@gmail.com');
    });
  });
})();
